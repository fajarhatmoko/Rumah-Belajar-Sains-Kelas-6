import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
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
  assert.equal(admin.role, 'superadmin');

  const student = normalizeGasStudent({
    student_id: 'STU-001',
    username: 'alya.6a',
    nama_lengkap: 'Alya Putri',
    kelas: '6a',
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
    }),
  });
  assert.equal(student.id, 'STU-001');
  assert.equal(student.kelas, '6A');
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
  assert.equal(normalizeChapterTarget('34'), 34);
  assert.equal(normalizeChapterTarget('35'), null);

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

test('parseStudentImportText parses CSV and Excel TSV rows with header skipping', () => {
  const csv = [
    'Nama Lengkap,Username/NIS,Kelas,Kata Sandi',
    'Nadia Sari,nadia.6a,6A,sandi123',
    'Budi Santoso,budi.6b,6b,1234',
    'X,bad user,6C,12',
    'Duplikat,nadia.6a,6A,pass1',
  ].join('\n');

  const parsed = parseStudentImportText(csv);
  assert.equal(parsed.rows.length, 2);
  assert.equal(parsed.rows[0].username, 'nadia.6a');
  assert.equal(parsed.rows[1].kelas, '6B');
  assert.equal(parsed.skipped.length, 2);
});

test('normalizeGasSettings applies safe defaults and passingScore bounds', () => {
  const settings = normalizeGasSettings({
    schoolName: 'SDN 1 Nusantara',
    passingScore: 75,
    allowStudentRegistration: false,
  });
  assert.equal(settings.schoolName, 'SDN 1 Nusantara');
  assert.equal(settings.passingScore, 75);
  assert.equal(settings.allowStudentRegistration, false);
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

test('all 34 chapters have unique valid YouTube IDs matching the updated dataset and detailed content', () => {
  const expectedYoutubeIds: Record<number, string> = {
    1: 'Ibv6duDhWeU',
    2: '-oL3m-BkMC4',
    3: 'nB7HNBsJNFc',
    4: 'HoiWcywfRHg',
    5: 'SMS416WHYPc',
    6: 'P7Q9qst71Fc',
    7: 'bcLnAeYPynw',
    8: 'UZzqoJF8K-k',
    9: 'GfuDWkt88bc',
    10: 'AKW3Zen8DD4',
    11: '8gvvB9POcVQ',
    12: '3HRDOa8jomA',
    13: '_vMIvibgEcg',
    14: 'PrH5Uwy6IDc',
    15: 'SMN-d94RWtQ',
    16: 'QkO5IR8swNg',
    17: '2WLDLdR69Vc',
    18: 'LNKMtlCuOvU',
    19: 'b2zRk9xGapo',
    20: 'DW3_nPSv1fs',
    21: 'AyTk5L6Usqw',
    22: 'aGCoygjCSGY',
    23: '-whzxEfRcmQ',
    24: 'icW71M07P30',
    25: 'nuH1lNBXLRw',
    26: 'mgKTvx7jmQ4',
    27: 'pNZRNH9lyOk',
    28: 'sIEIxvbqxHM',
    29: 'zTehAP1I_uQ',
    30: 'vZaxn6w0cQk',
    31: 'wAr5DARC6rc',
    32: '9awMyKdSnko',
    33: '4VeDjYu87SQ',
    34: 'lYznomaVWNc',
  };

  assert.equal(masterChapters.length, 34);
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
  }

  assert.equal(seenIds.size, 34);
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

test('all 34 chapters provide 10 unique Grade 6 HOTS questions (340 total) and buildInitialQuestionBank returns 490 questions', () => {
  const fullBank = buildInitialQuestionBank();
  assert.equal(fullBank.length, 490);

  const evalQuestions = fullBank.filter((q) => typeof q.chapterId === 'string');
  const chapterQuestions = fullBank.filter((q) => typeof q.chapterId === 'number');
  assert.equal(evalQuestions.length, 150);
  assert.equal(chapterQuestions.length, 340);

  const uniquePrompts = new Set<string>();
  const uniqueIds = new Set<string>();

  for (const ch of masterChapters) {
    const qs = generateQuestionsForChapter(ch.id, ch.title);
    assert.equal(qs.length, 10, `Chapter ${ch.id} (${ch.title}) should have 10 questions`);

    qs.forEach((q, idx) => {
      assert.equal(q.chapterId, ch.id);
      assert.equal(q.id, `q_${ch.id}_${idx + 1}`);
      assert.equal(q.type, 'pg');
      assert.ok(q.indicator.trim().length > 0, `Empty indicator on ${q.id}`);
      assert.match(q.cognitive, /^C[456]\s/, `Expected HOTS cognitive tag on ${q.id}: ${q.cognitive}`);
      assert.ok(!q.question.startsWith(`[${ch.title}]`), `Fallback bracket prefix found on ${q.id}`);
      assert.ok(q.question.length > 20, `Prompt too short on ${q.id}`);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, `Expected 4 options on ${q.id}`);
      assert.ok(typeof q.key === 'number' && q.key >= 0 && q.key < 4, `Invalid key on ${q.id}`);
      assert.ok(q.explanation.length > 15, `Explanation too short on ${q.id}`);

      uniquePrompts.add(q.question.trim());
      uniqueIds.add(q.id);
    });
  }

  assert.equal(uniqueIds.size, 340);
  assert.equal(uniquePrompts.size, 340);

  // Spot-check key chapters from dataset and Bab 3-7
  const bab1 = generateQuestionsForChapter(1, 'Rantai Makanan');
  assert.match(bab1[0].question, /fitoplankton, zooplankton/i);

  const bab3 = generateQuestionsForChapter(3, 'Adaptasi Makhluk Hidup');
  assert.match(bab3[0].question, /Kaktus dan tanaman mawar/i);
  assert.match(bab3[1].question, /teratai/i);
  assert.match(bab3[2].question, /kantong semar/i);
  assert.match(bab3[9].question, /Walang sangit|bunga bangkai/i);

  const bab4 = generateQuestionsForChapter(4, 'Pelestarian Lingkungan');
  assert.match(bab4[0].question, /Abrasi pantai/i);

  const bab5 = generateQuestionsForChapter(5, 'Fungsi Tubuh Hewan');
  assert.match(bab5[0].question, /seledri/i);
  assert.match(bab5[2].question, /gurat sisi/i);
  assert.match(bab5[5].question, /Mahkota bunga/i);

  const bab6 = generateQuestionsForChapter(6, 'Daur Hidup Hewan');
  assert.match(bab6[0].question, /Amelia mengelompokkan hewan di sawah/i);
  assert.match(bab6[4].question, /nimfa.*larva/i);

  const bab7 = generateQuestionsForChapter(7, 'Alat Gerak & Fungsinya');
  assert.match(bab7[0].question, /Rangka manusia tersusun atas berbagai jenis tulang/i);
  assert.match(bab7[2].question, /ibu jari/i);

  const bab8 = generateQuestionsForChapter(8, 'Sistem Sendi');
  assert.match(bab8[0].question, /sendi/i);
  assert.match(bab8[4].question, /sinartrosis|tengkorak/i);

  const bab9 = generateQuestionsForChapter(9, 'Sistem Otot');
  assert.match(bab9[0].question, /jaringan otot/i);
  assert.match(bab9[2].question, /bisep|barbel/i);

  const bab10 = generateQuestionsForChapter(10, 'Sistem Pernapasan');
  assert.match(bab10[0].question, /paru-paru|oksigen/i);
  assert.match(bab10[5].question, /udara pernapasan/i);

  const bab30 = generateQuestionsForChapter(30, 'Siklus Air');
  assert.equal(bab30[8].key, 0);
  assert.match(bab30[8].options?.[0] ?? '', /cuaca menjadi lebih ekstrem/i);

  const bab31 = generateQuestionsForChapter(31, 'Tata Surya');
  assert.match(bab31[0].question, /Bu Dina membagikan kartu ciri-ciri planet/i);

  const bab34 = generateQuestionsForChapter(34, 'Sumber Daya Alam');
  assert.match(bab34[0].question, /rosela/i);
  assert.match(bab34[9].question, /generasi mendatang/i);

  // Verify legacy [Chapter] fallback rows in sheet do not override real HOTS defaults
  const mergedWithLegacy = mergeQuestionBank(
    [bab3[0]],
    [{ ...bab3[0], question: '[Adaptasi Makhluk Hidup] Soal lama', isCustom: true }],
    []
  );
  assert.equal(mergedWithLegacy[0].question, bab3[0].question);
});

