import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ensureUniqueQuizResultIds,
  mergeQuestionBank,
  normalizeChapterTarget,
  normalizeGasAdmin,
  normalizeGasQuestion,
  normalizeGasQuizResult,
  normalizeGasSettings,
  normalizeGasStudent,
  parseStudentImportText,
  sanitizeImageUrl,
  stripDataUrlBase64,
  validateGasUrl,
} from './gasHelpers';
import {
  buildInitialQuestionBank,
  generateQuestionsForChapter,
  getChapterDetail,
  getTopicInfo,
  masterChapters,
  officialSlemanEvaluasiQuestions,
  topicsInfo,
} from '../data/curriculum';
import { EXAM_PACKAGES } from '../data/examPackages';
import type { QuizQuestion } from '../types';

test('validateGasUrl accepts valid HTTPS Apps Script URLs and rejects unsafe schemes', () => {
  const valid = validateGasUrl('https://script.google.com/macros/s/abc123/exec');
  assert.equal(valid.ok, true);

  assert.equal(validateGasUrl('http://script.google.com/macros/s/abc/exec').ok, false);
  assert.equal(validateGasUrl('javascript:alert(1)').ok, false);
  assert.equal(validateGasUrl('https://localhost:3000/exec').ok, false);
  assert.equal(validateGasUrl('').ok, false);
});

test('sanitizeImageUrl allows http/https and /assets/ paths while blocking unsafe URLs', () => {
  assert.equal(
    sanitizeImageUrl('https://drive.google.com/uc?export=view&id=123'),
    'https://drive.google.com/uc?export=view&id=123'
  );
  assert.equal(
    sanitizeImageUrl('/assets/tkad-p4/soal_01_mata.png'),
    '/assets/tkad-p4/soal_01_mata.png'
  );
  assert.equal(sanitizeImageUrl('//evil.example/img.png'), null);
  assert.equal(sanitizeImageUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeImageUrl('data:text/html,<script>'), null);
});

test('stripDataUrlBase64 extracts mimeType and raw base64 payload', () => {
  const parsed = stripDataUrlBase64('data:image/jpeg;base64,/9j/4AAQSkZJRg==');
  assert.equal(parsed.mimeType, 'image/jpeg');
  assert.equal(parsed.base64, '/9j/4AAQSkZJRg==');
});

test('normalizeGasAdmin and normalizeGasStudent parse Google Sheets row schemas', () => {
  const admin = normalizeGasAdmin({
    admin_id: 'ADM-001',
    username: 'admin',
    nama_lengkap: 'Administrator Utama',
    role: 'superadmin',
    created_at: '2026-11-29T11:00:00Z',
    last_login: '',
  });
  assert.equal(admin.id, 'ADM-001');
  assert.equal(admin.name, 'Administrator Utama');
  assert.equal(admin.role, 'admin_master');

  const teacher = normalizeGasAdmin(
    {
      admin_id: 'ADM-002',
      username: 'guru.sleman',
      nama_lengkap: 'Ibu Sari',
      role: 'guru',
    },
    { 'guru.sleman': 'SDN 1 Sleman' }
  );
  assert.equal(teacher.role, 'guru');
  assert.equal(teacher.schoolName, 'SDN 1 Sleman');

  const student = normalizeGasStudent({
    student_id: 'STU-001',
    username: 'alya.6a',
    nama_lengkap: 'Alya Putri',
    kelas: '6a',
    nama_sekolah: 'SDN 1 Sleman',
    total_poin: 240,
    bab_selesai: '[1,2]',
    badges: '["b1"]',
    progress: JSON.stringify({
      xp: 240,
      completedChapters: [1, 2],
      quizScores: { 1: 100, 2: 90 },
      badgesUnlocked: ['b1'],
      lastStudiedChapter: 3,
      evalScore: null,
      schoolHistory: [
        {
          id: 'log_1',
          studentId: 'STU-001',
          studentName: 'Alya Putri',
          username: 'alya.6a',
          previousSchool: 'SDN 2 Mlati',
          newSchool: 'SDN 1 Sleman',
          changedAt: '2026-11-29T10:00:00Z',
          changedBy: 'student',
        },
      ],
    }),
  });
  assert.equal(student.id, 'STU-001');
  assert.equal(student.kelas, '6A');
  assert.equal(student.schoolName, 'SDN 1 Sleman');
  assert.equal(student.progress.schoolHistory?.length, 1);
  assert.equal(student.progress.xp, 240);
  assert.deepEqual(student.progress.completedChapters, [1, 2]);
  assert.equal(student.progress.quizScores[1], 100);
});

test('normalizeGasQuestion parses PG, MCMA, and Kategori from sheet rows', () => {
  const mcma = normalizeGasQuestion({
    question_id: 'q_mcma_1',
    chapter_id: 2,
    type: 'mcma',
    indicator: 'Ciri khusus',
    cognitive: 'C3',
    question: 'Pilih ciri kaktus!',
    gambar_url: 'https://lh3.googleusercontent.com/d/xyz',
    options: JSON.stringify(['Daun duri', 'Batang tebal', 'Akar pendek']),
    keys: JSON.stringify([0, 1]),
    explanation: 'Daun duri kurangi penguapan.',
  });
  assert.ok(mcma);
  assert.equal(mcma.type, 'mcma');
  assert.equal(mcma.imageUrl, 'https://lh3.googleusercontent.com/d/xyz');
  assert.deepEqual(mcma.keys, [0, 1]);

  const kategori = normalizeGasQuestion({
    question_id: 'q_kat_1',
    chapter_id: 'eval',
    type: 'kategori',
    indicator: 'Energi',
    cognitive: 'C4',
    question: 'Tentukan Benar/Salah:',
    categories: JSON.stringify(['Sesuai', 'Tidak Sesuai']),
    statements: JSON.stringify([
      { text: 'Panel surya ubah cahaya jadi listrik', answer: 0 },
      { text: 'Batu bara terbarukan', answer: 1 },
    ]),
    explanation: 'Pembahasan energi.',
  });
  assert.ok(kategori);
  assert.equal(kategori.chapterId, 'eval');
  assert.deepEqual(kategori.categories, ['Sesuai', 'Tidak Sesuai']);
  assert.equal(kategori.statements?.length, 2);

  assert.equal(normalizeChapterTarget('eval_p1'), 'eval_p1');
  assert.equal(normalizeChapterTarget('EVAL_PROV'), 'eval_prov');
  assert.equal(normalizeChapterTarget('24'), 24);
  assert.equal(normalizeChapterTarget('25'), null);

  const provQ = normalizeGasQuestion({
    question_id: 'tkad_prov_1',
    chapter_id: 'eval_prov',
    type: 'pg',
    indicator: 'Tulang',
    cognitive: 'C2',
    question: 'Contoh soal provinsi',
    options: JSON.stringify(['A', 'B', 'C', 'D']),
    key: 2,
    explanation: 'Pembahasan',
  });
  assert.ok(provQ);
  assert.equal(provQ.chapterId, 'eval_prov');

  const qr = normalizeGasQuizResult({
    result_id: 'RES-1',
    student_id: 'STU-001',
    chapter_id: 'eval_p2',
    score: 90,
  });
  assert.equal(qr.chapterId, 'eval_p2');
  assert.equal(qr.chapterTitle, 'TKAD Sleman Paket 2 (P2)');
});

test('mergeQuestionBank overrides defaults with sheet edits and filters deleted IDs', () => {
  const defaults: QuizQuestion[] = [
    {
      id: 'q_1_1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Produsen',
      cognitive: 'C2',
      question: 'Soal asli',
      options: ['A', 'B'],
      key: 0,
      explanation: 'Penjelasan',
    },
    {
      id: 'q_1_2',
      chapterId: 1,
      type: 'pg',
      indicator: 'Hapus',
      cognitive: 'C2',
      question: 'Akan dihapus',
      options: ['A', 'B'],
      key: 1,
      explanation: 'Penjelasan',
    },
  ];
  const sheet: QuizQuestion[] = [
    {
      id: 'q_custom_1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Baru',
      cognitive: 'C3',
      question: 'Soal custom',
      options: ['X', 'Y'],
      key: 1,
      explanation: 'Baru',
      isCustom: true,
    },
    {
      id: 'q_1_1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Produsen Edit',
      cognitive: 'C2',
      question: 'Soal sudah diedit',
      options: ['A', 'B'],
      key: 1,
      explanation: 'Updated',
      isCustom: true,
    },
  ];

  const merged = mergeQuestionBank(defaults, sheet, ['q_1_2']);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'q_custom_1');
  assert.equal(merged[1].question, 'Soal sudah diedit');
});

test('parseStudentImportText parses 4-column and 5-column CSV rows with school resolution', () => {
  const csv4Col = [
    'Nama Lengkap,Username/NIS,Kelas,Kata Sandi',
    'Nadia Sari,nadia.6a,6A,sandi123',
    'Budi Santoso,budi.6b,6b,1234',
    'X,bad user,6C,12',
    'Duplikat,nadia.6a,6A,pass1',
  ].join('\n');

  const parsedDefault = parseStudentImportText(csv4Col, 'SDN 1 Sleman');
  assert.equal(parsedDefault.rows.length, 2);
  assert.equal(parsedDefault.rows[0].username, 'nadia.6a');
  assert.equal(parsedDefault.rows[0].schoolName, 'SDN 1 Sleman');
  assert.equal(parsedDefault.rows[1].kelas, '6B');
  assert.equal(parsedDefault.skipped.length, 2);

  const csv5Col = [
    'Nama Lengkap,Username,Kelas,Nama Sekolah,Kata Sandi',
    'Rani Kusuma,rani.6a,6a,SDN 3 Depok,sandi123',
  ].join('\n');
  const parsed5 = parseStudentImportText(csv5Col, 'SDN 1 Sleman');
  assert.equal(parsed5.rows.length, 1);
  assert.equal(parsed5.rows[0].schoolName, 'SDN 3 Depok');
  assert.equal(parsed5.rows[0].password, 'sandi123');
});

test('normalizeGasSettings applies safe defaults, passingScore bounds, and teacherSchools map', () => {
  const settings = normalizeGasSettings({
    schoolName: 'SDN 1 Nusantara',
    passingScore: 75,
    allowStudentRegistration: false,
    teacherSchools: { 'Guru.Sleman': 'SDN 1 Sleman' },
  });
  assert.equal(settings.schoolName, 'SDN 1 Nusantara');
  assert.equal(settings.passingScore, 75);
  assert.equal(settings.allowStudentRegistration, false);
  assert.equal(settings.teacherSchools?.['guru.sleman'], 'SDN 1 Sleman');
});

test('officialSlemanEvaluasiQuestions contains 30 Paket 4 TKAD questions with valid schemas and images', () => {
  assert.equal(officialSlemanEvaluasiQuestions.length, 30);

  let withImages = 0;
  for (const q of officialSlemanEvaluasiQuestions) {
    assert.equal(q.chapterId, 'eval');
    assert.ok(q.question.length > 10, `Question ${q.id} should have prompt text`);
    assert.ok(q.explanation.length > 10, `Question ${q.id} should have explanation`);

    if (q.imageUrl) {
      withImages += 1;
      assert.equal(sanitizeImageUrl(q.imageUrl), q.imageUrl, `Invalid imageUrl on ${q.id}`);
    }

    if (q.type === 'pg') {
      assert.ok(Array.isArray(q.options) && q.options.length === 4, `PG options on ${q.id}`);
      assert.ok(typeof q.key === 'number' && q.key >= 0 && q.key < 4, `PG key on ${q.id}`);
    } else if (q.type === 'mcma') {
      assert.ok(Array.isArray(q.options) && q.options.length === 3, `MCMA options on ${q.id}`);
      assert.ok(Array.isArray(q.keys) && q.keys.length >= 2, `MCMA keys on ${q.id}`);
    } else {
      assert.equal(q.type, 'kategori');
      assert.ok(Array.isArray(q.statements) && q.statements.length === 3, `Kategori statements on ${q.id}`);
    }
  }

  assert.equal(withImages, 21);
});

test('all 24 chapters have unique valid YouTube IDs, detailed content, and valid on-disk diagrams', () => {
  const expectedYoutubeIds: Record<number, string> = {
    1: 'PrH5Uwy6IDc',
    2: 'P7Q9qst71Fc',
    3: 'SMS416WHYPc',
    4: 'lYznomaVWNc',
    5: 'b2zRk9xGapo',
    6: 'nuH1lNBXLRw',
    7: '-whzxEfRcmQ',
    8: 'bcLnAeYPynw',
    9: 'UZzqoJF8K-k',
    10: 'GfuDWkt88bc',
    11: 'AKW3Zen8DD4',
    12: '8gvvB9POcVQ',
    13: '_vMIvibgEcg',
    14: '3HRDOa8jomA',
    15: 'Ibv6duDhWeU',
    16: '-oL3m-BkMC4',
    17: 'nB7HNBsJNFc',
    18: 'HoiWcywfRHg',
    19: 'sIEIxvbqxHM',
    20: 'zTehAP1I_uQ',
    21: 'icW71M07P30',
    22: 'wAr5DARC6rc',
    23: '4VeDjYu87SQ',
    24: '9awMyKdSnko',
  };

  assert.equal(masterChapters.length, 24);
  const seenIds = new Set<string>();

  for (const ch of masterChapters) {
    const topic = topicsInfo[ch.id];
    assert.ok(topic, `Missing topicsInfo for chapter ${ch.id}`);
    assert.match(topic.ytId, /^[a-zA-Z0-9_-]{11}$/, `Invalid ytId format for chapter ${ch.id}`);
    assert.equal(topic.ytId, expectedYoutubeIds[ch.id], `Unexpected ytId for chapter ${ch.id}`);
    assert.equal(getTopicInfo(ch.id).ytId, expectedYoutubeIds[ch.id]);
    assert.ok(topic.desc.length > 20, `Missing desc for chapter ${ch.id}`);
    assert.ok(topic.tips.length > 20, `Missing tips for chapter ${ch.id}`);
    seenIds.add(topic.ytId);

    const detail = getChapterDetail(ch.id, ch.title);
    assert.ok(detail.points.length >= 2, `Missing key points for chapter ${ch.id}`);
    assert.ok(detail.caseStudy.length > 20, `Missing caseStudy for chapter ${ch.id}`);
    assert.ok(detail.misconception.length > 20, `Missing misconception for chapter ${ch.id}`);

    for (const img of detail.images ?? []) {
      assert.equal(sanitizeImageUrl(img.src), img.src, `Invalid detail image src on Bab ${ch.id}`);
      const diskPath = path.join(process.cwd(), 'public', img.src.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(diskPath), `Missing detail image on disk: ${diskPath}`);
      assert.ok(fs.statSync(diskPath).size > 500, `Empty/corrupt detail image: ${diskPath}`);
    }

    for (const ex of detail.examples ?? []) {
      if (ex.image) {
        assert.equal(sanitizeImageUrl(ex.image), ex.image, `Invalid example image on Bab ${ch.id}`);
        const diskPath = path.join(process.cwd(), 'public', ex.image.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Missing example image on disk: ${diskPath}`);
        assert.ok(fs.statSync(diskPath).size > 500, `Empty/corrupt example image: ${diskPath}`);
      }
    }
  }

  assert.equal(seenIds.size, 24);
});

test('all five TKAD exam packages each provide 30 valid questions and every diagram exists on disk', () => {
  assert.equal(EXAM_PACKAGES.length, 5);
  const seenExamIds = new Set<string>();

  for (const pkg of EXAM_PACKAGES) {
    const qs = generateQuestionsForChapter(pkg.id, pkg.title);
    assert.equal(qs.length, 30, `Package ${pkg.id} should contain 30 questions`);

    for (const q of qs) {
      assert.equal(q.chapterId, pkg.id);
      assert.ok(!seenExamIds.has(q.id), `Duplicate exam question id: ${q.id}`);
      seenExamIds.add(q.id);
      assert.ok(q.question.trim().length > 10, `Question ${q.id} should have prompt text`);
      assert.ok(q.explanation.trim().length > 10, `Question ${q.id} should have explanation`);

      if (q.imageUrl) {
        assert.equal(sanitizeImageUrl(q.imageUrl), q.imageUrl, `Invalid imageUrl on ${q.id}`);
        const diskPath = path.join(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Missing image asset for ${q.id}: ${diskPath}`);
        assert.ok(fs.statSync(diskPath).size > 500, `Empty/corrupt image asset for ${q.id}: ${diskPath}`);
      }

      if (q.type === 'pg') {
        assert.ok(Array.isArray(q.options) && q.options.length === 4, `PG options on ${q.id}`);
        assert.ok(typeof q.key === 'number' && q.key >= 0 && q.key < 4, `PG key on ${q.id}`);
      } else if (q.type === 'mcma') {
        assert.ok(Array.isArray(q.options) && q.options.length >= 3, `MCMA options on ${q.id}`);
        assert.ok(Array.isArray(q.keys) && q.keys.length >= 2, `MCMA keys on ${q.id}`);
      } else {
        assert.equal(q.type, 'kategori');
        assert.ok(Array.isArray(q.categories) && q.categories.length === 2, `Categories on ${q.id}`);
        assert.ok(Array.isArray(q.statements) && q.statements.length === 3, `Statements on ${q.id}`);
      }
    }
  }

  assert.equal(seenExamIds.size, 150);
});

test('all 24 chapters provide 10 unique Grade 6 HOTS questions (240 total) and buildInitialQuestionBank returns 390 questions', () => {
  const fullBank = buildInitialQuestionBank();
  assert.equal(fullBank.length, 390);

  const evalQuestions = fullBank.filter((q) => typeof q.chapterId === 'string');
  const chapterQuestions = fullBank.filter((q) => typeof q.chapterId === 'number');
  assert.equal(evalQuestions.length, 150);
  assert.equal(chapterQuestions.length, 240);

  const uniquePrompts = new Set<string>();
  const uniqueIds = new Set<string>();

  for (const ch of masterChapters) {
    const qs = generateQuestionsForChapter(ch.id, ch.title);
    assert.equal(qs.length, 10, `Chapter ${ch.id} (${ch.title}) should have 10 questions`);

    qs.forEach((q, idx) => {
      assert.equal(q.chapterId, ch.id);
      assert.equal(q.id, `q_${ch.id}_${idx + 1}`);
      assert.ok(q.indicator.trim().length > 0, `Empty indicator on ${q.id}`);
      assert.match(q.cognitive, /^C[456]\s/, `Expected HOTS cognitive tag on ${q.id}: ${q.cognitive}`);
      assert.ok(!q.question.startsWith(`[${ch.title}]`), `Fallback bracket prefix found on ${q.id}`);
      assert.ok(q.question.length > 20, `Prompt too short on ${q.id}`);
      assert.ok(q.explanation.length > 15, `Explanation too short on ${q.id}`);

      if (q.imageUrl) {
        assert.equal(sanitizeImageUrl(q.imageUrl), q.imageUrl, `Invalid imageUrl on ${q.id}`);
        const diskPath = path.join(process.cwd(), 'public', q.imageUrl.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Missing image asset for ${q.id}: ${diskPath}`);
        assert.ok(fs.statSync(diskPath).size > 500, `Empty/corrupt image asset for ${q.id}: ${diskPath}`);
      }

      if (q.type === 'pg') {
        assert.ok(Array.isArray(q.options) && q.options.length === 4, `Expected 4 PG options on ${q.id}`);
        assert.ok(typeof q.key === 'number' && q.key >= 0 && q.key < 4, `Invalid PG key on ${q.id}`);
      } else if (q.type === 'mcma') {
        assert.ok(Array.isArray(q.options) && q.options.length >= 3, `Expected >=3 MCMA options on ${q.id}`);
        assert.ok(
          Array.isArray(q.keys) &&
            q.keys.length >= 2 &&
            q.keys.every((k) => Number.isInteger(k) && k >= 0 && k < (q.options?.length ?? 0)),
          `Invalid MCMA keys on ${q.id}`
        );
      } else {
        assert.equal(q.type, 'kategori');
        assert.ok(Array.isArray(q.categories) && q.categories.length === 2, `Expected 2 categories on ${q.id}`);
        assert.ok(Array.isArray(q.statements) && q.statements.length === 3, `Expected 3 statements on ${q.id}`);
      }

      uniquePrompts.add(q.question.trim());
      uniqueIds.add(q.id);
    });
  }

  assert.equal(uniqueIds.size, 240);
  assert.equal(uniquePrompts.size, 240);

  // Spot-check updated chapters aligned to Rangkuman TKA IPAS 2026/2027 PDF
  const bab1 = generateQuestionsForChapter(1, 'Bentuk dan Fungsi Pancaindera');
  assert.match(bab1[0].question, /penampang telinga/i);
  assert.equal(bab1[1].type, 'mcma');

  const bab3 = generateQuestionsForChapter(3, 'Bagian Tubuh Hewan & Manfaat SDA');
  assert.match(bab3[0].question, /Bambu.*Lidah buaya.*Sapi.*Singkong/i);

  const bab5 = generateQuestionsForChapter(5, 'Proses Perubahan Wujud Zat');
  assert.match(bab5[0].question, /gula merah/i);

  const bab13 = generateQuestionsForChapter(13, 'Peredaran Darah pada Manusia');
  assert.match(bab13[0].question, /Dayu/i);
  assert.match(bab13[2].question, /1–10/);

  const bab16 = generateQuestionsForChapter(16, 'Simbiosis');
  assert.match(bab16[2].question, /alelopati|amensalisme|gulma/i);

  const bab20 = generateQuestionsForChapter(20, 'Percobaan Bunyi');
  assert.equal(bab20[0].key, 1);
  assert.match(bab20[2].question, /MENIUP.*memukul/i);

  const bab22 = generateQuestionsForChapter(22, 'Planet dalam Tata Surya');
  assert.match(bab22[0].question, /timur ke barat|bintang kejora/i);

  const bab24 = generateQuestionsForChapter(24, 'Gerhana Matahari dan Bulan');
  assert.equal(bab24[1].key, 2);

  // Verify legacy [Chapter] fallback rows in sheet do not override real HOTS defaults
  const mergedWithLegacy = mergeQuestionBank(
    [bab3[0]],
    [{ ...bab3[0], question: '[Bagian Tubuh Hewan & Manfaat SDA] Soal lama', isCustom: true }],
    []
  );
  assert.equal(mergedWithLegacy[0].question, bab3[0].question);
});

test('normalizeGasQuizResult and ensureUniqueQuizResultIds prevent duplicate keys on missing or colliding sheet IDs', () => {
  const rowA = normalizeGasQuizResult({ student_id: 'STU_3a9e2ac1', chapter_id: 3, score: 80 }, 0);
  const rowB = normalizeGasQuizResult({ student_id: 'STU_3a9e2ac1', chapter_id: 3, score: 90 }, 1);
  assert.notEqual(rowA.id, rowB.id);

  const colliding = ensureUniqueQuizResultIds([
    { ...rowA, id: 'STU_3a9e2ac1_3_' },
    { ...rowB, id: 'STU_3a9e2ac1_3_' },
  ]);
  assert.equal(new Set(colliding.map((r) => r.id)).size, 2);
});

