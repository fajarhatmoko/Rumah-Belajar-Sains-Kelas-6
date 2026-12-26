import type { ChapterTarget, ExamTarget, QuizAnswerValue, QuizQuestion, StudentProgress } from '../types';

export const EXAM_TARGETS: readonly ExamTarget[] = [
  'eval_p1',
  'eval_p2',
  'eval_p3',
  'eval',
  'eval_prov',
];

export function isExamTarget(value: unknown): value is ExamTarget {
  return (
    value === 'eval_p1' ||
    value === 'eval_p2' ||
    value === 'eval_p3' ||
    value === 'eval' ||
    value === 'eval_prov'
  );
}

export function getEffectiveExamScores(progress: StudentProgress): Partial<Record<ExamTarget, number>> {
  const scores: Partial<Record<ExamTarget, number>> = { ...(progress.examScores ?? {}) };
  if (progress.evalScore !== null && scores.eval === undefined) {
    scores.eval = progress.evalScore;
  }
  return scores;
}

export function getBestExamScore(progress: StudentProgress): number | null {
  const values = Object.values(getEffectiveExamScores(progress)).filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v)
  );
  if (values.length === 0) return null;
  return Math.max(...values);
}

export function getCompletedExamCount(progress: StudentProgress): number {
  const scores = getEffectiveExamScores(progress);
  return EXAM_TARGETS.filter((id) => typeof scores[id] === 'number').length;
}

export interface QuizEvaluationResult {
  score: number;
  correctCount: number;
  wrongCount: number;
  isPass: boolean;
}

export interface StudentComputedStats {
  doneCount: number;
  pct: number;
  avgScore: number;
  level: number;
}

export function isQuestionAnswered(question: QuizQuestion, answer: QuizAnswerValue): boolean {
  if (question.type === 'pg') {
    return typeof answer === 'number' && Number.isInteger(answer) && answer >= 0;
  }
  if (question.type === 'mcma') {
    return Array.isArray(answer) && answer.length > 0;
  }
  if (question.type === 'kategori') {
    const stmtCount = question.statements?.length ?? 0;
    return (
      Array.isArray(answer) &&
      answer.length === stmtCount &&
      stmtCount > 0 &&
      answer.every((v) => v === 0 || v === 1)
    );
  }
  return false;
}

export function isQuestionCorrect(question: QuizQuestion, answer: QuizAnswerValue): boolean {
  if (question.type === 'pg') {
    return typeof answer === 'number' && answer === question.key;
  }
  if (question.type === 'mcma') {
    if (!Array.isArray(answer) || !Array.isArray(question.keys) || question.keys.length === 0) {
      return false;
    }
    const selected = Array.from(new Set(answer.filter((n): n is number => typeof n === 'number'))).sort(
      (a, b) => a - b
    );
    const expected = Array.from(new Set(question.keys)).sort((a, b) => a - b);
    return (
      selected.length === expected.length &&
      selected.every((val, idx) => val === expected[idx])
    );
  }
  if (question.type === 'kategori') {
    const statements = question.statements ?? [];
    if (!Array.isArray(answer) || answer.length !== statements.length || statements.length === 0) {
      return false;
    }
    return statements.every((stmt, idx) => answer[idx] === stmt.answer);
  }
  return false;
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  answers: QuizAnswerValue[],
  passingScore = 70
): QuizEvaluationResult {
  if (questions.length === 0) {
    return { score: 0, correctCount: 0, wrongCount: 0, isPass: false };
  }

  let correctCount = 0;
  questions.forEach((question, index) => {
    if (isQuestionCorrect(question, answers[index] ?? null)) {
      correctCount += 1;
    }
  });

  const wrongCount = questions.length - correctCount;
  const score = Math.round((correctCount / questions.length) * 100);
  return {
    score,
    correctCount,
    wrongCount,
    isPass: score >= passingScore,
  };
}

export function computeUnlockedBadges(progress: StudentProgress): string[] {
  const unlocked = new Set(progress.badgesUnlocked);
  const done = progress.completedChapters.length;
  const scores = Object.values(progress.quizScores);
  const avg = scores.length > 0 ? scores.reduce((sum, s) => sum + s, 0) / scores.length : 0;

  if (progress.completedChapters.includes(1)) unlocked.add('b1');
  if (
    progress.completedChapters.includes(1) &&
    progress.completedChapters.includes(2) &&
    progress.completedChapters.includes(3)
  ) {
    unlocked.add('b2');
  }
  if (
    progress.completedChapters.includes(11) &&
    progress.completedChapters.includes(12) &&
    progress.completedChapters.includes(13)
  ) {
    unlocked.add('b3');
  }
  if (progress.completedChapters.includes(5) && progress.completedChapters.includes(6)) {
    unlocked.add('b4');
  }
  if (progress.completedChapters.includes(22)) unlocked.add('b5');
  if (scores.includes(100)) unlocked.add('b6');
  if (done >= 5) unlocked.add('b7');
  if (progress.xp >= 100) unlocked.add('b8');
  if (progress.xp >= 300) unlocked.add('b19');
  if (progress.xp >= 500) unlocked.add('b9');
  if (done === 24) unlocked.add('b10');
  if (progress.completedChapters.includes(4) || progress.completedChapters.includes(18)) {
    unlocked.add('b11');
  }
  if (progress.completedChapters.includes(19)) unlocked.add('b12');
  if (progress.completedChapters.includes(7)) unlocked.add('b13');
  if (progress.completedChapters.includes(5)) unlocked.add('b14');
  if (progress.completedChapters.includes(20)) unlocked.add('b15');
  if (progress.completedChapters.includes(21)) unlocked.add('b16');
  if (progress.evalScore !== null || getCompletedExamCount(progress) > 0) unlocked.add('b17');
  if (unlocked.size >= 10) unlocked.add('b18');
  if (done >= 10 && avg >= 90) unlocked.add('b20');

  return Array.from(unlocked);
}

export function computeStudentStats(
  progress: StudentProgress,
  totalChapters = 24
): StudentComputedStats {
  const doneCount = progress.completedChapters.length;
  const pct = totalChapters > 0 ? Math.round((doneCount / totalChapters) * 100) : 0;
  const scores = Object.values(progress.quizScores);
  const avgScore =
    scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length) : 0;
  const level = Math.max(1, Math.floor(progress.xp / 150) + 1);

  return { doneCount, pct, avgScore, level };
}

export function applyQuizSubmission(
  current: StudentProgress,
  chapterId: ChapterTarget,
  score: number
): StudentProgress {
  const nextCompleted = new Set(current.completedChapters);
  const nextScores = { ...current.quizScores };
  const nextExamScores: Partial<Record<ExamTarget, number>> = {
    ...getEffectiveExamScores(current),
  };
  let nextEvalScore = current.evalScore;

  if (isExamTarget(chapterId)) {
    nextExamScores[chapterId] = score;
    if (chapterId === 'eval') {
      nextEvalScore = score;
    }
  } else {
    nextScores[chapterId] = Math.max(nextScores[chapterId] ?? 0, score);
    nextCompleted.add(chapterId);
  }

  const nextXp = current.xp + score;
  const draft: StudentProgress = {
    ...current,
    xp: nextXp,
    level: Math.max(1, Math.floor(nextXp / 150) + 1),
    completedChapters: Array.from(nextCompleted).sort((a, b) => a - b),
    quizScores: nextScores,
    examScores: nextExamScores,
    evalScore: nextEvalScore,
    updatedAt: new Date().toISOString(),
  };

  draft.badgesUnlocked = computeUnlockedBadges(draft);
  return draft;
}

export interface StudentRegistrationInput {
  name: string;
  username: string;
  kelas: string;
  schoolName: string;
  password: string;
}

export function validateStudentRegistration(
  input: StudentRegistrationInput
): { valid: true; normalized: StudentRegistrationInput } | { valid: false; error: string } {
  const name = input.name.trim();
  const username = input.username.trim().toLowerCase();
  const kelas = input.kelas.trim().toUpperCase();
  const schoolName = String(input.schoolName ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  const password = input.password;

  if (name.length < 2 || name.length > 60) {
    return { valid: false, error: 'Nama lengkap harus diisi (2-60 karakter).' };
  }
  if (!/^[a-z0-9._-]{3,24}$/.test(username)) {
    return {
      valid: false,
      error: 'Username/NIS hanya boleh huruf kecil, angka, titik, atau garis bawah (3-24 karakter).',
    };
  }
  if (kelas.length < 1 || kelas.length > 16) {
    return { valid: false, error: 'Kelas harus diisi (contoh: 6A).' };
  }
  if (schoolName.length < 3 || schoolName.length > 100) {
    return {
      valid: false,
      error: 'Nama sekolah wajib diisi (minimal 3 karakter, contoh: SDN 1 Sleman).',
    };
  }
  if (password.length < 4 || password.length > 64) {
    return { valid: false, error: 'Kata sandi minimal 4 karakter.' };
  }

  return {
    valid: true,
    normalized: { name, username, kelas, schoolName, password },
  };
}

