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

    assert.equal(store.verifyAdminLogin('admin2026').ok, true);
    assert.equal(store.verifyAdminLogin('wrongpass').ok, false);
  } finally {
    if (previousEnv !== undefined) {
      process.env.ADMIN_PASSCODE = previousEnv;
    }
  }
});

test('Student registration, login, school profile update, and quiz progress persistence', () => {
  const filePath = makeTempStorePath();
  const store = new AppStore(filePath);

  const reg = store.registerStudent({
    name: 'Siti Aminah',
    username: 'siti.6b',
    kelas: '6b',
    schoolName: 'SDN 1 Sleman',
    password: 'pass1234',
  });
  assert.equal(reg.ok, true);
  if (!reg.ok) return;
  assert.equal(reg.student.schoolName, 'SDN 1 Sleman');

  const loginOk = store.verifyStudentLogin('siti.6b', 'pass1234');
  assert.equal(loginOk.ok, true);

  const loginFail = store.verifyStudentLogin('siti.6b', 'wrong');
  assert.equal(loginFail.ok, false);

  const updated = store.recordStudentQuiz(reg.student.id, 1, 95);
  assert.ok(updated);
  assert.equal(updated?.xp, 95);
  assert.deepEqual(updated?.completedChapters, [1]);

  // Student updates Nama Sekolah: XP, quizScores, and badges must stay intact + log recorded
  const schoolChange = store.updateStudentSchool(reg.student.id, 'SDN 2 Mlati', 'student');
  assert.equal(schoolChange.ok, true);
  if (!schoolChange.ok) return;
  assert.equal(schoolChange.student.schoolName, 'SDN 2 Mlati');
  assert.equal(schoolChange.student.progress.xp, 95);
  assert.equal(schoolChange.student.progress.quizScores[1], 95);
  assert.ok(schoolChange.log);
  assert.equal(schoolChange.log?.previousSchool, 'SDN 1 Sleman');
  assert.equal(schoolChange.log?.newSchool, 'SDN 2 Mlati');

  const reloadedStore = new AppStore(filePath);
  const reloadedStudent = reloadedStore.getStudentById(reg.student.id);
  assert.ok(reloadedStudent);
  assert.equal(reloadedStudent?.schoolName, 'SDN 2 Mlati');
  assert.equal(reloadedStudent?.progress.quizScores[1], 95);
  assert.equal(reloadedStore.listSchoolChangeLogs().length, 1);
});

test('Role separation and school-scoped student management between Guru and Admin Master', () => {
  const filePath = makeTempStorePath();
  const store = new AppStore(filePath);

  // Guru requires valid schoolName
  const missingSchool = store.upsertStaffAccount({
    name: 'Pak Budi',
    username: 'guru.budi',
    role: 'guru',
    schoolName: '',
    password: 'pass123',
  });
  assert.equal(missingSchool.ok, false);

  const guruCreated = store.upsertStaffAccount({
    name: 'Bu Sari',
    username: 'guru.sleman',
    role: 'guru',
    schoolName: 'SDN 1 Sleman',
    password: 'guru123',
  });
  assert.equal(guruCreated.ok, true);

  const masterCreated = store.upsertStaffAccount({
    name: 'Admin Sistem',
    username: 'master.utama',
    role: 'admin_master',
    password: 'master123',
  });
  assert.equal(masterCreated.ok, true);

  // Guru cannot login on Master portal; Master cannot login on Guru portal
  const guruOnMaster = store.verifyAdminLogin('guru123', 'guru.sleman');
  assert.equal(guruOnMaster.ok, false);
  if (!guruOnMaster.ok) assert.equal(guruOnMaster.status, 403);

  const masterOnGuru = store.verifyTeacherLogin('master.utama', 'master123');
  assert.equal(masterOnGuru.ok, false);
  if (!masterOnGuru.ok) assert.equal(masterOnGuru.status, 403);

  const guruLogin = store.verifyTeacherLogin('guru.sleman', 'guru123');
  assert.equal(guruLogin.ok, true);

  // Seed students contain SDN 1 Sleman and SDN 2 Mlati
  const allStudents = store.listStudents();
  const slemanStudents = store.listStudents('SDN 1 Sleman');
  const mlatiStudent = allStudents.find((s) => s.schoolName === 'SDN 2 Mlati');
  assert.ok(slemanStudents.length > 0);
  assert.ok(slemanStudents.every((s) => s.schoolName === 'SDN 1 Sleman'));
  assert.ok(mlatiStudent);

  // Guru in SDN 1 Sleman cannot delete or reset password for SDN 2 Mlati student
  const crossDelete = store.adminDeleteStudent(mlatiStudent.id, 'SDN 1 Sleman');
  assert.equal(crossDelete.ok, false);
  if (!crossDelete.ok) assert.equal(crossDelete.status, 403);

  const crossReset = store.adminResetStudentPassword(mlatiStudent.id, 'newpass', 'SDN 1 Sleman');
  assert.equal(crossReset.ok, false);
  if (!crossReset.ok) assert.equal(crossReset.status, 403);

  // Master Admin (no school scope) can delete or reset any student
  const masterReset = store.adminResetStudentPassword(mlatiStudent.id, 'newpass');
  assert.equal(masterReset.ok, true);
});

test('Question bank CRUD supports pg, mcma, kategori, editing, and image uploads', () => {
  const filePath = makeTempStorePath();
  const store = new AppStore(filePath);

  // Seeded bank includes all 24 chapters + eval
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
