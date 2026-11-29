import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { AppStore, createAuthToken, hashPassword, verifyAuthToken, verifyPassword } from './store';

function makeTempStorePath(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sains-store-test-'));
  return path.join(dir, 'store.json');
}

test('scrypt password hashing and verification', () => {
  const hash = hashPassword('rahasia123');
  assert.equal(verifyPassword('rahasia123', hash), true);
  assert.equal(verifyPassword('salah', hash), false);
  assert.equal(verifyPassword('rahasia123', null), false);
});

test('HMAC auth token signing, verification, and tamper rejection', () => {
  const token = createAuthToken({
    sub: 'stu_1',
    role: 'student',
    name: 'Rafi',
    username: 'rafi6a',
    kelas: '6A',
  });

  const verified = verifyAuthToken(token);
  assert.ok(verified);
  assert.equal(verified?.sub, 'stu_1');
  assert.equal(verified?.role, 'student');

  const tampered = `${token.slice(0, -3)}xxx`;
  assert.equal(verifyAuthToken(tampered), null);
});

test('Admin claim locks once claimed and verifies admin login', () => {
  const previousEnv = process.env.ADMIN_PASSCODE;
  delete process.env.ADMIN_PASSCODE;

  try {
    const store = new AppStore(makeTempStorePath());
    assert.equal(store.getAuthStatus().adminConfigured, false);
    assert.equal(store.getAuthStatus().adminSource, 'unclaimed');

    const claim = store.claimAdminPassword('admin2026');
    assert.equal(claim.ok, true);
    assert.equal(store.getAuthStatus().adminConfigured, true);
    assert.equal(store.getAuthStatus().adminSource, 'claimed');

    const secondClaim = store.claimAdminPassword('anotherpass');
    assert.equal(secondClaim.ok, false);
    if (!secondClaim.ok) {
      assert.equal(secondClaim.status, 409);
    }

    assert.equal(store.verifyAdminLogin('admin2026'), true);
    assert.equal(store.verifyAdminLogin('wrongpass'), false);
  } finally {
    if (previousEnv !== undefined) {
      process.env.ADMIN_PASSCODE = previousEnv;
    }
  }
});

test('Student registration, login, and quiz progress persistence', () => {
  const filePath = makeTempStorePath();
  const store = new AppStore(filePath);

  const reg = store.registerStudent({
    name: 'Siti Aminah',
    username: 'siti.6b',
    kelas: '6b',
    password: 'pass1234',
  });
  assert.equal(reg.ok, true);
  if (!reg.ok) return;

  const loginOk = store.verifyStudentLogin('siti.6b', 'pass1234');
  assert.equal(loginOk.ok, true);

  const loginFail = store.verifyStudentLogin('siti.6b', 'wrong');
  assert.equal(loginFail.ok, false);

  const updated = store.recordStudentQuiz(reg.student.id, 1, 95);
  assert.ok(updated);
  assert.equal(updated?.xp, 95);
  assert.deepEqual(updated?.completedChapters, [1]);

  const reloadedStore = new AppStore(filePath);
  const reloadedStudent = reloadedStore.getStudentById(reg.student.id);
  assert.ok(reloadedStudent);
  assert.equal(reloadedStudent?.progress.quizScores[1], 95);
});

test('Question bank CRUD supports pg, mcma, kategori, editing, and image uploads', () => {
  const filePath = makeTempStorePath();
  const store = new AppStore(filePath);

  // Seeded bank includes all 34 chapters + eval
  assert.ok(store.listQuestions(1).length >= 5);
  assert.ok(store.listQuestions('eval').length >= 6);

  // Upload a valid 1x1 PNG
  const tinyPngBase64 =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
  const upload = store.saveUploadedImage(tinyPngBase64);
  assert.equal(upload.ok, true);
  if (!upload.ok) return;

  const filename = upload.imageUrl.replace('/api/uploads/', '');
  const resolved = store.resolveUploadFilePath(filename);
  assert.ok(resolved);
  assert.equal(resolved?.contentType, 'image/png');

  // Path traversal rejected
  assert.equal(store.resolveUploadFilePath('../store.json'), null);

  // Add MCMA question with uploaded image
  const mcmaRes = store.addQuestion({
    chapterId: 3,
    type: 'mcma',
    indicator: 'Adaptasi tumbuhan gurun',
    cognitive: 'C4 (Menganalisis)',
    question: 'Pilih ciri adaptasi tumbuhan pada gambar!',
    imageUrl: upload.imageUrl,
    options: ['Daun berbentuk duri', 'Akar sangat pendek', 'Batang berlapis lilin', 'Daun lebar dan tipis'],
    keys: [0, 2],
    explanation: 'Kaktus memiliki daun duri dan batang berlapis lilin.',
  });
  assert.equal(mcmaRes.ok, true);
  if (!mcmaRes.ok) return;
  assert.equal(mcmaRes.question.type, 'mcma');
  assert.equal(mcmaRes.question.imageUrl, upload.imageUrl);

  // Edit into Kategori question
  const editRes = store.updateQuestion(mcmaRes.question.id, {
    chapterId: 3,
    type: 'kategori',
    indicator: 'Adaptasi kaktus',
    cognitive: 'C4 (Menganalisis)',
    question: 'Tentukan Benar atau Salah mengenai kaktus:',
    imageUrl: upload.imageUrl,
    categories: ['Benar', 'Salah'],
    statements: [
      { text: 'Daun termodifikasi menjadi duri', answer: 0 },
      { text: 'Menyukai lingkungan sangat tergenang air', answer: 1 },
    ],
    explanation: 'Kaktus hidup di lingkungan kering.',
  });
  assert.equal(editRes.ok, true);
  if (!editRes.ok) return;
  assert.equal(editRes.question.type, 'kategori');
  assert.equal(editRes.question.statements?.length, 2);

  // Persist across reload
  const reloaded = new AppStore(filePath);
  const found = reloaded.listQuestions(3).find((q) => q.id === mcmaRes.question.id);
  assert.ok(found);
  assert.equal(found?.type, 'kategori');
  assert.equal(found?.imageUrl, upload.imageUrl);
});
