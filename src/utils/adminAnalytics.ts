import type { QuizResultRecord, StudentProgress, StudentSummary } from '../types';
import { computeStudentStats, getEffectiveExamScores } from './learningLogic';

export type ScoreDistributionSource = 'student_avg' | 'quiz_attempts';

export interface GraduationSlice {
  key: 'lulus' | 'belum_lulus' | 'belum_mulai';
  label: string;
  count: number;
  pct: number;
  color: string;
}

export interface ClassGraduationBreakdown {
  kelas: string;
  total: number;
  lulus: number;
  belumLulus: number;
  belumMulai: number;
  evaluated: number;
  passRate: number;
  avgScore: number;
}

export interface GraduationStats {
  totalStudents: number;
  evaluatedCount: number;
  lulusCount: number;
  belumLulusCount: number;
  belumMulaiCount: number;
  passRate: number;
  overallAvgScore: number;
  slices: GraduationSlice[];
  byClass: ClassGraduationBreakdown[];
}

export interface ScoreBucket {
  range: string;
  min: number;
  max: number;
  count: number;
  pct: number;
  isPassing: boolean;
}

export interface ScoreDistributionStats {
  source: ScoreDistributionSource;
  usedFallbackScores: boolean;
  totalItems: number;
  averageScore: number;
  highestScore: number | null;
  lowestScore: number | null;
  passingCount: number;
  passingPct: number;
  buckets: ScoreBucket[];
}

const SCORE_BUCKET_RANGES: ReadonlyArray<{ range: string; min: number; max: number }> = [
  { range: '0–49', min: 0, max: 49 },
  { range: '50–59', min: 50, max: 59 },
  { range: '60–69', min: 60, max: 69 },
  { range: '70–79', min: 70, max: 79 },
  { range: '80–89', min: 80, max: 89 },
  { range: '90–100', min: 90, max: 100 },
];

export function getAvailableClasses(students: StudentSummary[]): string[] {
  const set = new Set<string>();
  students.forEach((stu) => {
    const trimmed = stu.kelas.trim();
    if (trimmed) set.add(trimmed);
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'id', { numeric: true }));
}

export function filterStudentsByClass(
  students: StudentSummary[],
  classFilter: string
): StudentSummary[] {
  if (!classFilter || classFilter === 'all') return students;
  return students.filter((stu) => stu.kelas.trim() === classFilter);
}

export function getStudentEvaluationScore(
  progress: StudentProgress,
  totalChapters = 24
): number | null {
  const quizScores = Object.values(progress.quizScores).filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v)
  );
  if (quizScores.length > 0) {
    return computeStudentStats(progress, totalChapters).avgScore;
  }

  const examScores = Object.values(getEffectiveExamScores(progress)).filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v)
  );
  if (examScores.length > 0) {
    return Math.round(examScores.reduce((sum, s) => sum + s, 0) / examScores.length);
  }

  return null;
}

export function computeGraduationStats(
  students: StudentSummary[],
  passingScore: number,
  classFilter = 'all',
  totalChapters = 24
): GraduationStats {
  const scoped = filterStudentsByClass(students, classFilter);
  let lulusCount = 0;
  let belumLulusCount = 0;
  let belumMulaiCount = 0;
  let scoreSum = 0;

  const classMap = new Map<
    string,
    { total: number; lulus: number; belumLulus: number; belumMulai: number; scoreSum: number }
  >();

  scoped.forEach((stu) => {
    const kelasKey = stu.kelas.trim() || 'Lainnya';
    const entry = classMap.get(kelasKey) ?? {
      total: 0,
      lulus: 0,
      belumLulus: 0,
      belumMulai: 0,
      scoreSum: 0,
    };
    entry.total += 1;

    const avg = getStudentEvaluationScore(stu.progress, totalChapters);
    if (avg === null) {
      belumMulaiCount += 1;
      entry.belumMulai += 1;
    } else {
      scoreSum += avg;
      entry.scoreSum += avg;
      if (avg >= passingScore) {
        lulusCount += 1;
        entry.lulus += 1;
      } else {
        belumLulusCount += 1;
        entry.belumLulus += 1;
      }
    }

    classMap.set(kelasKey, entry);
  });

  const totalStudents = scoped.length;
  const evaluatedCount = lulusCount + belumLulusCount;
  const passRate = evaluatedCount > 0 ? Math.round((lulusCount / evaluatedCount) * 100) : 0;
  const overallAvgScore = evaluatedCount > 0 ? Math.round(scoreSum / evaluatedCount) : 0;

  const toPct = (count: number) =>
    totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;

  const slices: GraduationSlice[] = [
    {
      key: 'lulus',
      label: `Lulus (≥ ${passingScore})`,
      count: lulusCount,
      pct: toPct(lulusCount),
      color: '#10b981',
    },
    {
      key: 'belum_lulus',
      label: `Remedial (< ${passingScore})`,
      count: belumLulusCount,
      pct: toPct(belumLulusCount),
      color: '#f59e0b',
    },
    {
      key: 'belum_mulai',
      label: 'Belum Mulai',
      count: belumMulaiCount,
      pct: toPct(belumMulaiCount),
      color: '#94a3b8',
    },
  ];

  const byClass: ClassGraduationBreakdown[] = Array.from(classMap.entries())
    .sort(([a], [b]) => a.localeCompare(b, 'id', { numeric: true }))
    .map(([kelas, item]) => {
      const evaluated = item.lulus + item.belumLulus;
      return {
        kelas,
        total: item.total,
        lulus: item.lulus,
        belumLulus: item.belumLulus,
        belumMulai: item.belumMulai,
        evaluated,
        passRate: evaluated > 0 ? Math.round((item.lulus / evaluated) * 100) : 0,
        avgScore: evaluated > 0 ? Math.round(item.scoreSum / evaluated) : 0,
      };
    });

  return {
    totalStudents,
    evaluatedCount,
    lulusCount,
    belumLulusCount,
    belumMulaiCount,
    passRate,
    overallAvgScore,
    slices,
    byClass,
  };
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function computeScoreDistribution(
  students: StudentSummary[],
  quizResults: QuizResultRecord[],
  passingScore: number,
  classFilter = 'all',
  source: ScoreDistributionSource = 'student_avg',
  totalChapters = 24
): ScoreDistributionStats {
  const scopedStudents = filterStudentsByClass(students, classFilter);
  const scopedIds = new Set(scopedStudents.map((s) => s.id));
  const scopedUsernames = new Set(scopedStudents.map((s) => s.username.toLowerCase()));

  let scores: number[] = [];
  let usedFallbackScores = false;

  if (source === 'student_avg') {
    scores = scopedStudents
      .map((stu) => getStudentEvaluationScore(stu.progress, totalChapters))
      .filter((s): s is number => s !== null)
      .map(clampScore);
  } else {
    const matchedAttempts = quizResults.filter((qr) => {
      if (classFilter !== 'all') {
        const matchesClass = qr.kelas.trim() === classFilter;
        const matchesStudent =
          scopedIds.has(qr.studentId) || scopedUsernames.has(qr.username.toLowerCase());
        return matchesClass || matchesStudent;
      }
      return true;
    });

    if (matchedAttempts.length > 0) {
      scores = matchedAttempts.map((qr) => clampScore(qr.score));
    } else {
      // Fallback to stored per-chapter & exam scores from student records if attempt log is empty
      const derivedScores: number[] = [];
      scopedStudents.forEach((stu) => {
        Object.values(stu.progress.quizScores).forEach((s) => {
          if (typeof s === 'number' && Number.isFinite(s)) derivedScores.push(clampScore(s));
        });
        Object.values(getEffectiveExamScores(stu.progress)).forEach((s) => {
          if (typeof s === 'number' && Number.isFinite(s)) derivedScores.push(clampScore(s));
        });
      });
      if (derivedScores.length > 0) {
        usedFallbackScores = true;
      }
      scores = derivedScores;
    }
  }

  const totalItems = scores.length;
  const counts = SCORE_BUCKET_RANGES.map(() => 0);

  scores.forEach((score) => {
    const idx = SCORE_BUCKET_RANGES.findIndex((b) => score >= b.min && score <= b.max);
    if (idx >= 0) {
      counts[idx] += 1;
    }
  });

  const buckets: ScoreBucket[] = SCORE_BUCKET_RANGES.map((b, idx) => ({
    range: b.range,
    min: b.min,
    max: b.max,
    count: counts[idx],
    pct: totalItems > 0 ? Math.round((counts[idx] / totalItems) * 100) : 0,
    isPassing: b.max >= passingScore && b.min >= passingScore,
  }));

  const passingCount = scores.filter((s) => s >= passingScore).length;
  const averageScore =
    totalItems > 0 ? Math.round(scores.reduce((sum, s) => sum + s, 0) / totalItems) : 0;

  return {
    source,
    usedFallbackScores,
    totalItems,
    averageScore,
    highestScore: totalItems > 0 ? Math.max(...scores) : null,
    lowestScore: totalItems > 0 ? Math.min(...scores) : null,
    passingCount,
    passingPct: totalItems > 0 ? Math.round((passingCount / totalItems) * 100) : 0,
    buckets,
  };
}
