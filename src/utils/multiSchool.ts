import type {
  AdminAccount,
  AuthSession,
  QuizResultRecord,
  SchoolChangeLog,
  StaffRole,
  StudentSummary,
  UserRole,
} from '../types';
import { computeStudentStats } from './learningLogic';

export type StaffDashboardTab = 'overview' | 'schools' | 'students' | 'questions' | 'settings';

export function formatSchoolName(raw?: string | null): string {
  if (!raw) return '';
  return String(raw).trim().replace(/\s+/g, ' ');
}

export function normalizeSchoolKey(raw?: string | null): string {
  return formatSchoolName(raw).toLowerCase();
}

export function isSameSchool(schoolA?: string | null, schoolB?: string | null): boolean {
  const keyA = normalizeSchoolKey(schoolA);
  const keyB = normalizeSchoolKey(schoolB);
  return keyA.length > 0 && keyA === keyB;
}

export function validateSchoolName(
  raw: string
): { valid: true; normalized: string } | { valid: false; error: string } {
  const normalized = formatSchoolName(raw);
  if (normalized.length < 3) {
    return { valid: false, error: 'Nama sekolah wajib diisi (minimal 3 karakter).' };
  }
  if (normalized.length > 100) {
    return { valid: false, error: 'Nama sekolah maksimal 100 karakter.' };
  }
  return { valid: true, normalized };
}

export function normalizeStaffRole(rawRole?: string | null): StaffRole {
  const normalized = String(rawRole ?? '')
    .trim()
    .toLowerCase();
  if (normalized === 'guru' || normalized === 'teacher') {
    return 'guru';
  }
  return 'admin_master';
}

export function getStaffRoleLabel(rawRole?: string | null): string {
  return normalizeStaffRole(rawRole) === 'guru' ? 'Guru Sekolah' : 'Admin Master';
}

export function canAccessStaffTab(role: UserRole, tab: StaffDashboardTab): boolean {
  if (role === 'admin_master') {
    return true;
  }
  if (role === 'guru') {
    return tab === 'overview' || tab === 'students' || tab === 'questions';
  }
  return false;
}

export function getAllowedTabsForRole(role: UserRole): StaffDashboardTab[] {
  if (role === 'admin_master') {
    return ['overview', 'schools', 'students', 'questions', 'settings'];
  }
  if (role === 'guru') {
    return ['overview', 'students', 'questions'];
  }
  return [];
}

export function resolveRestrictedTabFromLocation(
  role: UserRole,
  search: string,
  pathname = '/',
  hash = ''
): { tab: StaffDashboardTab; deniedAttempt: boolean } {
  const params = new URLSearchParams(search);
  const queryTab = (params.get('tab') ?? params.get('page') ?? '').trim().toLowerCase();
  const pathLower = pathname.toLowerCase();
  const hashLower = hash.replace(/^#/, '').trim().toLowerCase();

  const candidateRaw =
    queryTab ||
    (pathLower.includes('settings') || pathLower.includes('pengaturan') || pathLower.includes('database')
      ? 'settings'
      : pathLower.includes('schools') || pathLower.includes('sekolah')
        ? 'schools'
        : pathLower.includes('students') || pathLower.includes('siswa')
          ? 'students'
          : pathLower.includes('questions') || pathLower.includes('soal')
            ? 'questions'
            : hashLower);

  const validTabs: StaffDashboardTab[] = ['overview', 'schools', 'students', 'questions', 'settings'];
  const requestedTab = validTabs.includes(candidateRaw as StaffDashboardTab)
    ? (candidateRaw as StaffDashboardTab)
    : 'overview';

  if (!canAccessStaffTab(role, requestedTab)) {
    return { tab: 'overview', deniedAttempt: true };
  }
  return { tab: requestedTab, deniedAttempt: false };
}

export function getAvailableSchools(
  students: StudentSummary[],
  admins: AdminAccount[] = []
): string[] {
  const byKey = new Map<string, string>();
  students.forEach((s) => {
    const formatted = formatSchoolName(s.schoolName);
    const key = normalizeSchoolKey(formatted);
    if (key && !byKey.has(key)) {
      byKey.set(key, formatted);
    }
  });
  admins.forEach((a) => {
    const formatted = formatSchoolName(a.schoolName);
    const key = normalizeSchoolKey(formatted);
    if (key && !byKey.has(key)) {
      byKey.set(key, formatted);
    }
  });
  return Array.from(byKey.values()).sort((a, b) => a.localeCompare(b, 'id'));
}

export function scopeStudentsForSession(
  students: StudentSummary[],
  session: AuthSession
): StudentSummary[] {
  if (session.role === 'admin_master') {
    return students;
  }
  if (session.role === 'guru') {
    return students.filter((s) => isSameSchool(s.schoolName, session.user.schoolName));
  }
  return [];
}

export function scopeQuizResultsForSession(
  quizResults: QuizResultRecord[],
  students: StudentSummary[],
  session: AuthSession
): QuizResultRecord[] {
  const studentSchoolById = new Map<string, string>();
  const studentSchoolByUsername = new Map<string, string>();

  students.forEach((stu) => {
    const formatted = formatSchoolName(stu.schoolName);
    if (stu.id) studentSchoolById.set(stu.id, formatted);
    if (stu.username) studentSchoolByUsername.set(stu.username.toLowerCase(), formatted);
  });

  const hydrated = quizResults.map((qr) => {
    const resolvedSchool =
      studentSchoolById.get(qr.studentId) ||
      studentSchoolByUsername.get(qr.username.toLowerCase()) ||
      formatSchoolName(qr.schoolName);
    return {
      ...qr,
      schoolName: resolvedSchool,
    };
  });

  if (session.role === 'admin_master') {
    return hydrated;
  }
  if (session.role === 'guru') {
    return hydrated.filter((qr) => isSameSchool(qr.schoolName, session.user.schoolName));
  }
  return [];
}

export interface SchoolSummaryRow {
  schoolKey: string;
  schoolName: string;
  isUnassigned: boolean;
  studentCount: number;
  teacherCount: number;
  evaluatedCount: number;
  passCount: number;
  passRate: number;
  avgScore: number;
  totalXp: number;
  totalChaptersDone: number;
  quizAttemptCount: number;
}

export function computeSchoolSummaries(
  students: StudentSummary[],
  admins: AdminAccount[],
  quizResults: QuizResultRecord[],
  passingScore: number,
  totalChapters = 24
): SchoolSummaryRow[] {
  const map = new Map<
    string,
    {
      schoolName: string;
      isUnassigned: boolean;
      studentCount: number;
      teacherCount: number;
      evaluatedCount: number;
      passCount: number;
      scoreSum: number;
      totalXp: number;
      totalChaptersDone: number;
      quizAttemptCount: number;
    }
  >();

  const ensureEntry = (rawSchool?: string | null) => {
    const formatted = formatSchoolName(rawSchool);
    const key = normalizeSchoolKey(formatted) || '__unassigned__';
    const existing = map.get(key);
    if (existing) return existing;
    const created = {
      schoolName: formatted || 'Belum Diisi Sekolah',
      isUnassigned: !formatted,
      studentCount: 0,
      teacherCount: 0,
      evaluatedCount: 0,
      passCount: 0,
      scoreSum: 0,
      totalXp: 0,
      totalChaptersDone: 0,
      quizAttemptCount: 0,
    };
    map.set(key, created);
    return created;
  };

  const studentSchoolById = new Map<string, string>();
  const studentSchoolByUsername = new Map<string, string>();

  students.forEach((stu) => {
    const entry = ensureEntry(stu.schoolName);
    entry.studentCount += 1;
    entry.totalXp += stu.progress.xp;
    const stats = computeStudentStats(stu.progress, totalChapters);
    entry.totalChaptersDone += stats.doneCount;
    if (Object.keys(stu.progress.quizScores).length > 0) {
      entry.evaluatedCount += 1;
      entry.scoreSum += stats.avgScore;
      if (stats.avgScore >= passingScore) {
        entry.passCount += 1;
      }
    }
    if (stu.id) studentSchoolById.set(stu.id, stu.schoolName);
    if (stu.username) studentSchoolByUsername.set(stu.username.toLowerCase(), stu.schoolName);
  });

  admins.forEach((adm) => {
    if (normalizeStaffRole(adm.role) === 'guru' && formatSchoolName(adm.schoolName)) {
      const entry = ensureEntry(adm.schoolName);
      entry.teacherCount += 1;
    }
  });

  quizResults.forEach((qr) => {
    const resolvedSchool =
      studentSchoolById.get(qr.studentId) ??
      studentSchoolByUsername.get(qr.username.toLowerCase()) ??
      qr.schoolName ??
      '';
    const key = normalizeSchoolKey(resolvedSchool) || '__unassigned__';
    const entry = map.get(key);
    if (entry) {
      entry.quizAttemptCount += 1;
    }
  });

  return Array.from(map.entries())
    .map(([schoolKey, row]) => ({
      schoolKey,
      schoolName: row.schoolName,
      isUnassigned: row.isUnassigned,
      studentCount: row.studentCount,
      teacherCount: row.teacherCount,
      evaluatedCount: row.evaluatedCount,
      passCount: row.passCount,
      passRate:
        row.evaluatedCount > 0 ? Math.round((row.passCount / row.evaluatedCount) * 100) : 0,
      avgScore:
        row.evaluatedCount > 0 ? Math.round(row.scoreSum / row.evaluatedCount) : 0,
      totalXp: row.totalXp,
      totalChaptersDone: row.totalChaptersDone,
      quizAttemptCount: row.quizAttemptCount,
    }))
    .sort((a, b) => {
      if (a.isUnassigned !== b.isUnassigned) return a.isUnassigned ? 1 : -1;
      return b.studentCount - a.studentCount || a.schoolName.localeCompare(b.schoolName, 'id');
    });
}

export function collectSchoolChangeLogs(
  students: StudentSummary[],
  extraLogs: SchoolChangeLog[] = []
): SchoolChangeLog[] {
  const byId = new Map<string, SchoolChangeLog>();

  extraLogs.forEach((log) => {
    if (log.id) byId.set(log.id, log);
  });

  students.forEach((stu) => {
    const history = stu.progress.schoolHistory ?? [];
    history.forEach((item) => {
      if (item.id && !byId.has(item.id)) {
        byId.set(item.id, item);
      }
    });
  });

  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime()
  );
}
