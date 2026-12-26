import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyQuizSubmission,
  calculateQuizResult,
  computeStudentStats,
  computeUnlockedBadges,
  getBestExamScore,
  getCompletedExamCount,
  isQuestionAnswered,
  isQuestionCorrect,
  validateStudentRegistration,
} from './learningLogic';
import type { QuizQuestion, StudentProgress } from '../types';

function makeEmptyProgress(): StudentProgress {
  return {
    xp: 0,
    level: 1,
    completedChapters: [],
    quizScores: {},
    examScores: {},
    badgesUnlocked: [],
    lastStudiedChapter: 1,
    evalScore: null,
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

test('calculateQuizResult evaluates pg, mcma, and kategori questions accurately', () => {
  const questions: QuizQuestion[] = [
    {
      id: 'q1',
      chapterId: 1,
      type: 'pg',
      indicator: 'Produsen',
      cognitive: 'C2',
      question: 'Produsen?',
      options: ['Tikus', 'Padi', 'Ular', 'Elang'],
      key: 1,
      explanation: 'Padi produsen',
    },
    {
      id: 'q2',
      chapterId: 1,
      type: 'mcma',
      indicator: 'Konsumen',
      cognitive: 'C3',
      question: 'Pilih dua hewan herbivora!',
      options: ['Kelinci', 'Harimau', 'Sapi', 'Elang'],
      keys: [0, 2],
      explanation: 'Kelinci dan sapi',
    },
    {
      id: 'q3',
      chapterId: 1,
      type: 'kategori',
      indicator: 'Pernyataan Ekosistem',
      cognitive: 'C4',
      question: 'Tentukan Benar atau Salah',
      categories: ['Benar', 'Salah'],
      statements: [
        { text: 'Padi membuat makanan sendiri', answer: 0 },
        { text: 'Jamur adalah produsen', answer: 1 },
      ],
      explanation: 'Jamur adalah pengurai',
    },
  ];

  // All correct (even with MCMA options selected in reverse order)
  const allCorrect = calculateQuizResult(questions, [1, [2, 0], [0, 1]]);
  assert.equal(allCorrect.correctCount, 3);
  assert.equal(allCorrect.score, 100);
  assert.equal(allCorrect.isPass, true);

  // Partial MCMA & wrong kategori statement should mark those questions wrong
  const partial = calculateQuizResult(questions, [1, [0], [0, 0]]);
  assert.equal(partial.correctCount, 1);
  assert.equal(partial.wrongCount, 2);
  assert.equal(partial.score, 33);
  assert.equal(partial.isPass, false);

  assert.equal(isQuestionAnswered(questions[1], []), false);
  assert.equal(isQuestionAnswered(questions[1], [0]), true);
  assert.equal(isQuestionAnswered(questions[2], [0, null]), false);
  assert.equal(isQuestionAnswered(questions[2], [0, 1]), true);
  assert.equal(isQuestionCorrect(questions[2], [0, 1]), true);
});

test('applyQuizSubmission unlocks badges and updates XP, level, and examScores across packages', () => {
  const initial = makeEmptyProgress();
  const afterCh1 = applyQuizSubmission(initial, 1, 100);
  assert.deepEqual(afterCh1.completedChapters, [1]);
  assert.equal(afterCh1.quizScores[1], 100);
  assert.equal(afterCh1.xp, 100);
  assert.ok(afterCh1.badgesUnlocked.includes('b1'));
  assert.ok(afterCh1.badgesUnlocked.includes('b6'));
  assert.ok(afterCh1.badgesUnlocked.includes('b8'));

  const afterP1 = applyQuizSubmission(afterCh1, 'eval_p1', 83);
  assert.equal(afterP1.examScores?.eval_p1, 83);
  assert.equal(afterP1.evalScore, null);
  assert.equal(getCompletedExamCount(afterP1), 1);
  assert.equal(getBestExamScore(afterP1), 83);
  assert.ok(afterP1.badgesUnlocked.includes('b17'));

  const afterEval = applyQuizSubmission(afterP1, 'eval', 90);
  assert.equal(afterEval.evalScore, 90);
  assert.equal(afterEval.examScores?.eval, 90);
  assert.equal(getCompletedExamCount(afterEval), 2);
  assert.equal(getBestExamScore(afterEval), 90);
  assert.equal(afterEval.xp, 273);
  assert.equal(afterEval.level, 2);
});

test('computeUnlockedBadges awards b2 when chapters 1, 2, and 3 are completed', () => {
  const p: StudentProgress = {
    ...makeEmptyProgress(),
    completedChapters: [1, 2, 3],
    quizScores: { 1: 80, 2: 90, 3: 85 },
    xp: 255,
  };
  const badges = computeUnlockedBadges(p);
  assert.ok(badges.includes('b1'));
  assert.ok(badges.includes('b2'));
  assert.ok(!badges.includes('b10'));
});

test('computeStudentStats computes completion percentage and average score', () => {
  const p: StudentProgress = {
    ...makeEmptyProgress(),
    completedChapters: [1, 2],
    quizScores: { 1: 80, 2: 100 },
    xp: 180,
  };
  const stats = computeStudentStats(p, 24);
  assert.equal(stats.doneCount, 2);
  assert.equal(stats.pct, 8);
  assert.equal(stats.avgScore, 90);
  assert.equal(stats.level, 2);
});

test('validateStudentRegistration validates and normalizes input including required schoolName', () => {
  const ok = validateStudentRegistration({
    name: '  Alya Putri  ',
    username: 'Alya_6A ',
    kelas: ' 6a ',
    schoolName: '  SDN   1 Sleman ',
    password: 'password123',
  });
  assert.equal(ok.valid, true);
  if (ok.valid) {
    assert.equal(ok.normalized.name, 'Alya Putri');
    assert.equal(ok.normalized.username, 'alya_6a');
    assert.equal(ok.normalized.kelas, '6A');
    assert.equal(ok.normalized.schoolName, 'SDN 1 Sleman');
  }

  const missingSchool = validateStudentRegistration({
    name: 'Budi',
    username: 'budi_6b',
    kelas: '6B',
    schoolName: '  ',
    password: 'secret',
  });
  assert.equal(missingSchool.valid, false);

  const shortSchool = validateStudentRegistration({
    name: 'Budi',
    username: 'budi_6b',
    kelas: '6B',
    schoolName: 'SD',
    password: 'secret',
  });
  assert.equal(shortSchool.valid, false);

  const badUser = validateStudentRegistration({
    name: 'Budi',
    username: 'budi spaces!',
    kelas: '6B',
    schoolName: 'SDN 1 Sleman',
    password: 'secret',
  });
  assert.equal(badUser.valid, false);
});

