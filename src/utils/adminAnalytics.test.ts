import assert from 'node:assert/strict';
import test from 'node:test';
import type { QuizResultRecord, StudentSummary } from '../types';
import {
  computeGraduationStats,
  computeScoreDistribution,
  getAvailableClasses,
} from './adminAnalytics';
import { createEmptyProgress } from './gasHelpers';

function makeStudent(
  id: string,
  name: string,
  kelas: string,
  quizScores: Record<number, number>,
  evalScore: number | null = null
): StudentSummary {
  const progress = createEmptyProgress();
  progress.quizScores = quizScores;
  progress.completedChapters = Object.keys(quizScores).map(Number);
  progress.evalScore = evalScore;
  if (evalScore !== null) {
    progress.examScores = { eval: evalScore };
  }
  return {
    id,
    name,
    username: id,
    kelas,
    schoolName: 'SDN 1 Sleman',
    hasPassword: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    progress,
  };
}

function makeQuizResult(
  id: string,
  studentId: string,
  kelas: string,
  score: number
): QuizResultRecord {
  return {
    id,
    studentId,
    studentName: studentId,
    username: studentId,
    kelas,
    chapterId: 1,
    chapterTitle: 'Bab 1',
    score,
    correctCount: Math.round(score / 10),
    wrongCount: 10 - Math.round(score / 10),
    totalQuestions: 10,
    details: [],
    submittedAt: '2026-02-01T00:00:00.000Z',
  };
}

test('getAvailableClasses returns deduplicated sorted class labels', () => {
  const students = [
    makeStudent('s1', 'Ayu', '6B', { 1: 80 }),
    makeStudent('s2', 'Budi', '6A', { 1: 90 }),
    makeStudent('s3', 'Citra', '6B', { 1: 60 }),
    makeStudent('s4', 'Doni', ' 6C ', {}),
  ];
  assert.deepEqual(getAvailableClasses(students), ['6A', '6B', '6C']);
});

test('computeGraduationStats handles empty student list cleanly', () => {
  const stats = computeGraduationStats([], 70);
  assert.equal(stats.totalStudents, 0);
  assert.equal(stats.evaluatedCount, 0);
  assert.equal(stats.passRate, 0);
  assert.equal(stats.overallAvgScore, 0);
  assert.deepEqual(stats.byClass, []);
});

test('computeGraduationStats categorizes passing, remedial, and not-started students', () => {
  const students = [
    makeStudent('s1', 'Ayu', '6A', { 1: 80, 2: 90 }), // avg 85 -> Lulus
    makeStudent('s2', 'Budi', '6A', { 1: 70 }), // avg 70 -> Lulus (boundary)
    makeStudent('s3', 'Citra', '6B', { 1: 60, 2: 65 }), // avg 63 -> Remedial
    makeStudent('s4', 'Doni', '6B', {}), // no scores -> Belum Mulai
    makeStudent('s5', 'Eka', '6B', {}, 88), // exam-only -> avg 88 -> Lulus
  ];

  const stats = computeGraduationStats(students, 70);
  assert.equal(stats.totalStudents, 5);
  assert.equal(stats.evaluatedCount, 4);
  assert.equal(stats.lulusCount, 3);
  assert.equal(stats.belumLulusCount, 1);
  assert.equal(stats.belumMulaiCount, 1);
  assert.equal(stats.passRate, 75);
  assert.equal(stats.overallAvgScore, Math.round((85 + 70 + 63 + 88) / 4));

  const class6A = stats.byClass.find((c) => c.kelas === '6A');
  assert.ok(class6A);
  assert.equal(class6A.passRate, 100);
  assert.equal(class6A.lulus, 2);

  // Stricter KKM 75 shifts Budi (70) into remedial
  const stricter = computeGraduationStats(students, 75, '6A');
  assert.equal(stricter.totalStudents, 2);
  assert.equal(stricter.lulusCount, 1);
  assert.equal(stricter.belumLulusCount, 1);
  assert.equal(stricter.passRate, 50);
});

test('computeScoreDistribution bins student averages and quiz attempts accurately', () => {
  const students = [
    makeStudent('s1', 'Ayu', '6A', { 1: 100 }),
    makeStudent('s2', 'Budi', '6A', { 1: 80 }),
    makeStudent('s3', 'Citra', '6B', { 1: 69 }),
    makeStudent('s4', 'Doni', '6B', { 1: 45 }),
    makeStudent('s5', 'Eka', '6B', {}),
  ];

  const avgDist = computeScoreDistribution(students, [], 70, 'all', 'student_avg');
  assert.equal(avgDist.totalItems, 4);
  assert.equal(avgDist.highestScore, 100);
  assert.equal(avgDist.lowestScore, 45);
  assert.equal(avgDist.passingCount, 2);
  assert.equal(avgDist.passingPct, 50);

  const byRange = Object.fromEntries(avgDist.buckets.map((b) => [b.range, b.count]));
  assert.deepEqual(byRange, {
    '0–49': 1,
    '50–59': 0,
    '60–69': 1,
    '70–79': 0,
    '80–89': 1,
    '90–100': 1,
  });

  const attempts: QuizResultRecord[] = [
    makeQuizResult('r1', 's1', '6A', 95),
    makeQuizResult('r2', 's2', '6A', 75),
    makeQuizResult('r3', 's3', '6B', 55),
  ];
  const attemptDist = computeScoreDistribution(students, attempts, 70, '6A', 'quiz_attempts');
  assert.equal(attemptDist.totalItems, 2);
  assert.equal(attemptDist.usedFallbackScores, false);
  assert.equal(attemptDist.passingCount, 2);
  assert.equal(attemptDist.passingPct, 100);
});

test('computeScoreDistribution falls back to stored student scores when attempt log is empty', () => {
  const students = [makeStudent('s1', 'Ayu', '6A', { 1: 85, 2: 92 })];
  const attemptDist = computeScoreDistribution(students, [], 70, 'all', 'quiz_attempts');
  assert.equal(attemptDist.totalItems, 2);
  assert.equal(attemptDist.usedFallbackScores, true);
  assert.equal(attemptDist.averageScore, 89);
});
