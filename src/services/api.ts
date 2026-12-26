import { buildInitialQuestionBank } from '../data/curriculum';
import type {
  AdminAccount,
  AppSettings,
  AuthSession,
  ChapterTarget,
  ExamTarget,
  GasAllData,
  KategoriStatement,
  QuestionType,
  QuizAnswerDetail,
  QuizQuestion,
  QuizResultRecord,
  SchoolChangeLog,
  StudentProgress,
  StudentSummary,
} from '../types';
import {
  createEmptyProgress,
  DEFAULT_APP_SETTINGS,
  ensureUniqueQuizResultIds,
  mergeQuestionBank,
  normalizeGasAdmin,
  normalizeGasQuestion,
  normalizeGasQuizResult,
  normalizeGasSettings,
  normalizeGasStudent,
  sanitizeImageUrl,
  validateGasUrl,
} from '../utils/gasHelpers';
import {
  applyQuizSubmission,
  computeUnlockedBadges,
  getEffectiveExamScores,
  isExamTarget,
  validateStudentRegistration,
} from '../utils/learningLogic';
import {
  collectSchoolChangeLogs,
  formatSchoolName,
  isSameSchool,
  normalizeStaffRole,
  validateSchoolName,
} from '../utils/multiSchool';

export const DEFAULT_GAS_URL =
  import.meta.env?.VITE_GAS_WEBAPP_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbyqhJOSjV8BkeikzCHnO-FbyX9_hxv_ROVrgcJ4mU4emZFMuXCr25UFREhAFHJaG1cw/exec';

const GAS_URL_OVERRIDE_KEY = 'rbs_gas_url_override';
const GAS_CACHE_KEY = 'rbs_gas_cache_v7';

export interface QuestionPayload {
  id?: string;
  chapterId: ChapterTarget;
  type: QuestionType;
  indicator: string;
  cognitive: string;
  question: string;
  imageUrl?: string | null;
  options?: string[];
  key?: number;
  keys?: number[];
  categories?: [string, string];
  statements?: KategoriStatement[];
  explanation: string;
}

export interface QuizSubmissionPayload {
  chapterId: ChapterTarget;
  chapterTitle: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  details: QuizAnswerDetail[];
  schoolName?: string;
}

export interface UpsertAdminInput {
  id?: string;
  username: string;
  name: string;
  role: string;
  schoolName?: string;
  password?: string;
}

export interface UpsertStudentInput {
  id?: string;
  name: string;
  username: string;
  kelas: string;
  schoolName: string;
  password?: string;
  progress?: StudentProgress;
}

interface GasEnvelope<T = Record<string, unknown>> {
  success?: boolean;
  ok?: boolean;
  message?: string;
  error?: string;
  timestamp?: string;
  url?: string;
  fileUrl?: string;
  imageUrl?: string;
  data?: T;
  admin?: Record<string, unknown>;
  student?: Record<string, unknown>;
  question?: Record<string, unknown>;
  result?: Record<string, unknown>;
  settings?: Record<string, unknown>;
}

function assertMasterAdminAccess(session?: AuthSession): void {
  if (session && session.role !== 'admin_master') {
    throw new Error('Akses ditolak. Fitur ini hanya tersedia untuk Admin Master.');
  }
}

function assertStaffAccess(session?: AuthSession): void {
  if (session && session.role !== 'admin_master' && session.role !== 'guru') {
    throw new Error('Akses ditolak. Masuk sebagai Guru atau Admin Master terlebih dahulu.');
  }
}

export function getGasUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_GAS_URL;
  const override = window.localStorage.getItem(GAS_URL_OVERRIDE_KEY);
  if (override) {
    const check = validateGasUrl(override);
    if (check.ok) return check.url;
  }
  return DEFAULT_GAS_URL;
}

export function hasGasUrlOverride(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.localStorage.getItem(GAS_URL_OVERRIDE_KEY));
}

export function setGasUrlOverride(rawUrl: string, session?: AuthSession): string {
  assertMasterAdminAccess(session);
  const check = validateGasUrl(rawUrl);
  if (!check.ok) {
    throw new Error(check.error);
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(GAS_URL_OVERRIDE_KEY, check.url);
  }
  return check.url;
}

export function resetGasUrlOverride(session?: AuthSession): string {
  assertMasterAdminAccess(session);
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(GAS_URL_OVERRIDE_KEY);
  }
  return DEFAULT_GAS_URL;
}

export function readCachedGasData(): GasAllData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(GAS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GasAllData>;
    if (!parsed || !Array.isArray(parsed.questions) || !Array.isArray(parsed.students)) {
      return null;
    }
    const students = parsed.students;
    return {
      admins: Array.isArray(parsed.admins) ? parsed.admins : [],
      students,
      quizResults: Array.isArray(parsed.quizResults)
        ? ensureUniqueQuizResultIds(parsed.quizResults)
        : [],
      questions: parsed.questions,
      settings: normalizeGasSettings(parsed.settings),
      schoolChangeLogs: collectSchoolChangeLogs(
        students,
        Array.isArray(parsed.schoolChangeLogs) ? parsed.schoolChangeLogs : []
      ),
      syncedAt: typeof parsed.syncedAt === 'string' ? parsed.syncedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function writeCachedGasData(data: GasAllData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(GAS_CACHE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function updateCachedGasData(updater: (current: GasAllData) => GasAllData): GasAllData {
  const current: GasAllData = readCachedGasData() ?? {
    admins: [],
    students: [],
    quizResults: [],
    questions: buildInitialQuestionBank(),
    settings: { ...DEFAULT_APP_SETTINGS },
    schoolChangeLogs: [],
    syncedAt: new Date().toISOString(),
  };
  const next = updater(current);
  writeCachedGasData(next);
  return next;
}

async function callGas<T = Record<string, unknown>>(
  action: string,
  payload: Record<string, unknown> = {}
): Promise<GasEnvelope<T>> {
  const url = getGasUrl();
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, payload }),
  });

  const rawText = await response.text();
  let parsed: GasEnvelope<T>;
  try {
    parsed = JSON.parse(rawText) as GasEnvelope<T>;
  } catch {
    throw new Error('Respons dari server tidak valid. Silakan coba beberapa saat lagi.');
  }

  if (!response.ok || parsed.success === false || parsed.ok === false) {
    throw new Error(
      parsed.error || parsed.message || `Permintaan gagal diproses (${response.status}).`
    );
  }

  return parsed;
}

function serializeStudentPayload(input: {
  id: string;
  name: string;
  username: string;
  kelas: string;
  schoolName: string;
  password?: string;
  progress: StudentProgress;
}): Record<string, unknown> {
  const cleanSchool = formatSchoolName(input.schoolName);
  const progressWithSchool: StudentProgress = {
    ...input.progress,
    ...(cleanSchool ? { schoolName: cleanSchool } : {}),
    schoolHistory: input.progress.schoolHistory ?? [],
    updatedAt: input.progress.updatedAt || new Date().toISOString(),
  };

  return {
    student_id: input.id,
    id: input.id,
    username: input.username.trim().toLowerCase(),
    nama_lengkap: input.name.trim(),
    name: input.name.trim(),
    kelas: input.kelas.trim().toUpperCase(),
    nama_sekolah: cleanSchool,
    schoolName: cleanSchool,
    sekolah: cleanSchool,
    ...(input.password ? { password: input.password, pin: input.password } : {}),
    total_poin: progressWithSchool.xp,
    level: progressWithSchool.level,
    bab_selesai: progressWithSchool.completedChapters,
    completedChapters: progressWithSchool.completedChapters,
    badges: progressWithSchool.badgesUnlocked,
    badgesUnlocked: progressWithSchool.badgesUnlocked,
    quiz_scores: progressWithSchool.quizScores,
    exam_scores: getEffectiveExamScores(progressWithSchool),
    eval_score: progressWithSchool.evalScore,
    last_studied_chapter: progressWithSchool.lastStudiedChapter,
    school_history: progressWithSchool.schoolHistory,
    progress: progressWithSchool,
    updated_at: progressWithSchool.updatedAt,
  };
}

function serializeQuestionPayload(id: string, payload: QuestionPayload): Record<string, unknown> {
  const safeImg = sanitizeImageUrl(payload.imageUrl) ?? '';
  return {
    id,
    question_id: id,
    chapterId: payload.chapterId,
    chapter_id: payload.chapterId,
    type: payload.type,
    tipe_soal: payload.type,
    indicator: payload.indicator.trim(),
    indikator: payload.indicator.trim(),
    cognitive: payload.cognitive,
    kognitif: payload.cognitive,
    question: payload.question.trim(),
    pertanyaan: payload.question.trim(),
    imageUrl: safeImg,
    gambar_url: safeImg,
    options: payload.options ?? [],
    key: payload.key ?? 0,
    keys: payload.keys ?? [],
    categories: payload.categories ?? ['Benar', 'Salah'],
    statements: payload.statements ?? [],
    explanation: payload.explanation.trim(),
    pembahasan: payload.explanation.trim(),
    isCustom: true,
  };
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export const api = {
  async ping(session?: AuthSession): Promise<{ ok: boolean; message: string; timestamp: string }> {
    assertMasterAdminAccess(session);
    const res = await callGas('ping', {});
    return {
      ok: true,
      message: res.message || 'Terhubung ke database utama',
      timestamp: res.timestamp || new Date().toISOString(),
    };
  },

  async getAllData(): Promise<{ data: GasAllData; fromCache: boolean }> {
    try {
      const res = await callGas<{
        admins?: Array<Record<string, unknown>>;
        students?: Array<Record<string, unknown>>;
        quizResults?: Array<Record<string, unknown>>;
        questions?: Array<Record<string, unknown>>;
        settings?: Record<string, unknown>;
      }>('getAllData', {});

      const raw = res.data ?? {};
      const settings = normalizeGasSettings(raw.settings);
      const admins = Array.isArray(raw.admins)
        ? raw.admins.map((row) => normalizeGasAdmin(row, settings.teacherSchools))
        : [];

      const rawQuizResults = Array.isArray(raw.quizResults)
        ? ensureUniqueQuizResultIds(
            raw.quizResults.map((row, idx) => normalizeGasQuizResult(row, idx))
          )
        : [];
      const students = Array.isArray(raw.students) ? raw.students.map(normalizeGasStudent) : [];

      const resultsByStudent = new Map<string, QuizResultRecord[]>();
      rawQuizResults.forEach((qr) => {
        const key = qr.studentId || qr.username;
        if (!key) return;
        const list = resultsByStudent.get(key) ?? [];
        list.push(qr);
        resultsByStudent.set(key, list);
      });

      const hydratedStudents = students.map((stu) => {
        const stuResults = [
          ...(resultsByStudent.get(stu.id) ?? []),
          ...(stu.username !== stu.id ? resultsByStudent.get(stu.username) ?? [] : []),
        ];
        if (stuResults.length === 0) return stu;
        const nextScores = { ...stu.progress.quizScores };
        const nextCompleted = new Set(stu.progress.completedChapters);
        const nextExamScores: Partial<Record<ExamTarget, number>> = {
          ...getEffectiveExamScores(stu.progress),
        };
        let nextEval = stu.progress.evalScore;
        stuResults.forEach((qr) => {
          if (isExamTarget(qr.chapterId)) {
            const prevExam = nextExamScores[qr.chapterId];
            nextExamScores[qr.chapterId] = prevExam === undefined ? qr.score : Math.max(prevExam, qr.score);
            if (qr.chapterId === 'eval') {
              nextEval = nextEval === null ? qr.score : Math.max(nextEval, qr.score);
            }
          } else {
            nextScores[qr.chapterId] = Math.max(nextScores[qr.chapterId] ?? 0, qr.score);
            nextCompleted.add(qr.chapterId);
          }
        });
        const nextProgress: StudentProgress = {
          ...stu.progress,
          completedChapters: Array.from(nextCompleted).sort((a, b) => a - b),
          quizScores: nextScores,
          examScores: nextExamScores,
          evalScore: nextEval,
          ...(stu.schoolName ? { schoolName: stu.schoolName } : {}),
        };
        nextProgress.badgesUnlocked = computeUnlockedBadges(nextProgress);
        return {
          ...stu,
          progress: nextProgress,
        };
      });

      // Dynamically resolve student current schoolName on quizResults
      const schoolById = new Map<string, string>();
      const schoolByUsername = new Map<string, string>();
      hydratedStudents.forEach((stu) => {
        if (stu.id) schoolById.set(stu.id, stu.schoolName);
        if (stu.username) schoolByUsername.set(stu.username.toLowerCase(), stu.schoolName);
      });

      const quizResults = rawQuizResults.map((qr) => ({
        ...qr,
        schoolName:
          schoolById.get(qr.studentId) ||
          schoolByUsername.get(qr.username.toLowerCase()) ||
          qr.schoolName ||
          '',
      }));

      const sheetQuestions = Array.isArray(raw.questions)
        ? raw.questions
            .map(normalizeGasQuestion)
            .filter((q): q is QuizQuestion => q !== null)
        : [];

      const questions = mergeQuestionBank(
        buildInitialQuestionBank(),
        sheetQuestions,
        settings.deletedQuestionIds
      );

      const schoolChangeLogs = collectSchoolChangeLogs(hydratedStudents);

      const normalized: GasAllData = {
        admins,
        students: hydratedStudents,
        quizResults,
        questions,
        settings,
        schoolChangeLogs,
        syncedAt: new Date().toISOString(),
      };

      writeCachedGasData(normalized);
      return { data: normalized, fromCache: false };
    } catch (err) {
      const cached = readCachedGasData();
      if (cached) {
        return { data: cached, fromCache: true };
      }
      throw err;
    }
  },

  async loginTeacher(payload: { username: string; password: string }): Promise<AuthSession> {
    const cleanUsername = payload.username.trim().toLowerCase();
    const res = await callGas<Record<string, unknown>>('loginAdmin', {
      username: cleanUsername,
      password: payload.password,
    });

    const rawAdmin = res.admin ?? (res.data as Record<string, unknown> | undefined) ?? {};
    let admin = normalizeGasAdmin({
      ...rawAdmin,
      username: rawAdmin.username ?? cleanUsername,
    });

    // Hydrate role & schoolName from full synced state if GAS login payload omitted columns
    let cached = readCachedGasData();
    if (!cached || cached.admins.length === 0) {
      try {
        const fresh = await this.getAllData();
        cached = fresh.data;
      } catch {
        // Proceed with cached/response data
      }
    }
    const matchedAdmin = cached?.admins.find(
      (a) => a.username.toLowerCase() === admin.username || (admin.id && a.id === admin.id)
    );
    if (matchedAdmin) {
      admin = {
        ...matchedAdmin,
        ...admin,
        role: rawAdmin.role ? admin.role : matchedAdmin.role,
        schoolName: admin.schoolName || matchedAdmin.schoolName || cached?.settings.teacherSchools?.[admin.username] || '',
      };
    } else if (!admin.schoolName) {
      admin.schoolName = cached?.settings.teacherSchools?.[admin.username] || '';
    }

    const staffRole = normalizeStaffRole(admin.role);
    if (staffRole !== 'guru') {
      throw new Error(
        'Akun ini terdaftar sebagai Admin Master. Silakan masuk melalui tab Admin Master.'
      );
    }

    const assignedSchool = formatSchoolName(admin.schoolName);
    if (!assignedSchool) {
      throw new Error(
        'Akun Guru ini belum ditautkan ke nama sekolah. Hubungi Admin Master untuk mengatur sekolah Anda.'
      );
    }

    return {
      token: String(res.data?.token ?? `gas_guru_${admin.id || admin.username}`),
      role: 'guru',
      user: {
        id: admin.id || `guru_${admin.username}`,
        name: admin.name || 'Guru Sekolah',
        username: admin.username,
        schoolName: assignedSchool,
        adminRole: 'guru',
      },
    };
  },

  async loginMasterAdmin(payload: { username: string; password: string }): Promise<AuthSession> {
    const cleanUsername = payload.username.trim().toLowerCase();
    const res = await callGas<Record<string, unknown>>('loginAdmin', {
      username: cleanUsername,
      password: payload.password,
    });

    const rawAdmin = res.admin ?? (res.data as Record<string, unknown> | undefined) ?? {};
    let admin = normalizeGasAdmin({
      ...rawAdmin,
      username: rawAdmin.username ?? cleanUsername,
    });

    let cached = readCachedGasData();
    if (!cached || cached.admins.length === 0) {
      try {
        const fresh = await this.getAllData();
        cached = fresh.data;
      } catch {
        // Ignore fallback failure
      }
    }
    const matchedAdmin = cached?.admins.find(
      (a) => a.username.toLowerCase() === admin.username || (admin.id && a.id === admin.id)
    );
    if (matchedAdmin && !rawAdmin.role) {
      admin = { ...matchedAdmin, ...admin, role: matchedAdmin.role };
    }

    const staffRole = normalizeStaffRole(admin.role);
    if (staffRole === 'guru') {
      throw new Error(
        'Akun Guru tidak memiliki akses Admin Master. Silakan masuk melalui tab Login Guru.'
      );
    }

    return {
      token: String(res.data?.token ?? `gas_master_${admin.id || admin.username}`),
      role: 'admin_master',
      user: {
        id: admin.id || `adm_${admin.username}`,
        name: admin.name || 'Admin Master',
        username: admin.username,
        adminRole: admin.role || 'admin_master',
      },
    };
  },

  async upsertAdmin(input: UpsertAdminInput, session?: AuthSession): Promise<AdminAccount> {
    assertMasterAdminAccess(session);
    const id = input.id?.trim() || generateId('ADM');
    const cleanUsername = input.username.trim().toLowerCase();
    const normalizedRole = normalizeStaffRole(input.role);
    let cleanSchool = formatSchoolName(input.schoolName);

    if (normalizedRole === 'guru') {
      const check = validateSchoolName(cleanSchool);
      if (!check.valid) {
        throw new Error(check.error);
      }
      cleanSchool = check.normalized;
    } else {
      cleanSchool = '';
    }

    const payload = {
      admin_id: id,
      id,
      username: cleanUsername,
      nama_lengkap: input.name.trim(),
      name: input.name.trim(),
      role: normalizedRole,
      nama_sekolah: cleanSchool,
      schoolName: cleanSchool,
      sekolah: cleanSchool,
      ...(input.password?.trim() ? { password: input.password.trim() } : {}),
    };

    const res = await callGas<Record<string, unknown>>('upsertAdmin', payload);
    const rawAdmin = res.admin ?? res.data ?? payload;
    const saved = normalizeGasAdmin({
      ...payload,
      ...rawAdmin,
      role: normalizedRole,
      nama_sekolah: cleanSchool,
      schoolName: cleanSchool,
    });

    const cachedBefore = readCachedGasData();
    if (cachedBefore) {
      const nextTeacherSchools = { ...(cachedBefore.settings.teacherSchools ?? {}) };
      if (normalizedRole === 'guru' && cleanSchool) {
        nextTeacherSchools[cleanUsername] = cleanSchool;
      } else {
        delete nextTeacherSchools[cleanUsername];
      }
      await this.saveSettings(
        {
          ...cachedBefore.settings,
          teacherSchools: nextTeacherSchools,
        },
        session
      ).catch(() => {
        // Keep local cache updated even if settings call encounters transient issue
      });
    }

    updateCachedGasData((cur) => {
      const exists = cur.admins.some((a) => a.id === saved.id || a.username === saved.username);
      const admins = exists
        ? cur.admins.map((a) => (a.id === saved.id || a.username === saved.username ? saved : a))
        : [...cur.admins, saved];
      return { ...cur, admins };
    });

    return saved;
  },

  async deleteAdmin(adminId: string, session?: AuthSession): Promise<{ ok: boolean }> {
    assertMasterAdminAccess(session);
    const targetAdmin = readCachedGasData()?.admins.find((a) => a.id === adminId);
    await callGas('deleteAdmin', { admin_id: adminId, id: adminId });
    updateCachedGasData((cur) => {
      const nextTeacherSchools = { ...(cur.settings.teacherSchools ?? {}) };
      if (targetAdmin?.username) {
        delete nextTeacherSchools[targetAdmin.username.toLowerCase()];
      }
      return {
        ...cur,
        admins: cur.admins.filter((a) => a.id !== adminId),
        settings: { ...cur.settings, teacherSchools: nextTeacherSchools },
      };
    });
    return { ok: true };
  },

  async loginStudent(payload: { username: string; password: string }): Promise<AuthSession> {
    const res = await callGas<Record<string, unknown>>('loginStudent', {
      username: payload.username.trim(),
      password: payload.password,
      pin: payload.password,
    });

    const rawStudent = res.student ?? (res.data as Record<string, unknown> | undefined) ?? {};
    const student = normalizeGasStudent(rawStudent);

    // Enrich schoolName from cached synced student if GAS login endpoint returned partial columns
    const cachedStudent = readCachedGasData()?.students.find(
      (s) => s.id === student.id || s.username === student.username
    );
    const resolvedSchool = student.schoolName || cachedStudent?.schoolName || '';
    const resolvedProgress: StudentProgress = {
      ...student.progress,
      ...(resolvedSchool ? { schoolName: resolvedSchool } : {}),
      schoolHistory:
        (student.progress.schoolHistory?.length ?? 0) > 0
          ? student.progress.schoolHistory
          : cachedStudent?.progress.schoolHistory ?? [],
    };

    return {
      token: String(res.data?.token ?? `gas_stu_${student.id || student.username}`),
      role: 'student',
      user: {
        id: student.id,
        name: student.name,
        username: student.username,
        kelas: student.kelas,
        schoolName: resolvedSchool,
      },
      progress: resolvedProgress,
    };
  },

  async registerStudent(payload: {
    name: string;
    username: string;
    kelas: string;
    schoolName: string;
    password: string;
  }): Promise<AuthSession> {
    const check = validateStudentRegistration(payload);
    if (!check.valid) {
      throw new Error(check.error);
    }

    const cached = readCachedGasData();
    if (cached && !cached.settings.allowStudentRegistration) {
      throw new Error('Pendaftaran mandiri peserta didik sedang dinonaktifkan.');
    }
    if (
      cached?.students.some((s) => s.username.toLowerCase() === check.normalized.username)
    ) {
      throw new Error('Username/NIS sudah terdaftar. Silakan gunakan tab Masuk.');
    }

    const student = await this.upsertStudent({
      name: check.normalized.name,
      username: check.normalized.username,
      kelas: check.normalized.kelas,
      schoolName: check.normalized.schoolName,
      password: check.normalized.password,
      progress: createEmptyProgress(check.normalized.schoolName),
    });

    return {
      token: `gas_stu_${student.id}`,
      role: 'student',
      user: {
        id: student.id,
        name: student.name,
        username: student.username,
        kelas: student.kelas,
        schoolName: student.schoolName,
      },
      progress: student.progress,
    };
  },

  async upsertStudent(input: UpsertStudentInput, session?: AuthSession): Promise<StudentSummary> {
    const cached = readCachedGasData();
    const existingStudent = input.id
      ? cached?.students.find((s) => s.id === input.id)
      : undefined;

    let effectiveSchool = formatSchoolName(input.schoolName);

    if (session?.role === 'guru') {
      const teacherSchool = formatSchoolName(session.user.schoolName);
      if (!teacherSchool) {
        throw new Error('Akun Guru belum memiliki sekolah yang ditetapkan.');
      }
      if (existingStudent && !isSameSchool(existingStudent.schoolName, teacherSchool)) {
        throw new Error('Anda hanya dapat mengelola peserta didik dari sekolah Anda sendiri.');
      }
      if (effectiveSchool && !isSameSchool(effectiveSchool, teacherSchool)) {
        throw new Error('Guru hanya dapat mendaftarkan peserta didik di sekolah yang sama.');
      }
      effectiveSchool = teacherSchool;
    }

    if (!existingStudent || effectiveSchool) {
      const schoolCheck = validateSchoolName(effectiveSchool);
      if (!schoolCheck.valid) {
        throw new Error(schoolCheck.error);
      }
      effectiveSchool = schoolCheck.normalized;
    }

    const id = input.id?.trim() || generateId('STU');
    const baseProgress = input.progress ?? existingStudent?.progress ?? createEmptyProgress(effectiveSchool);

    // Record school change log when staff updates a student's school
    const previousSchool = formatSchoolName(existingStudent?.schoolName);
    let nextHistory = baseProgress.schoolHistory ?? [];
    if (
      existingStudent &&
      session &&
      (session.role === 'admin_master' || session.role === 'guru') &&
      effectiveSchool &&
      !isSameSchool(previousSchool, effectiveSchool)
    ) {
      const log: SchoolChangeLog = {
        id: generateId('SCH'),
        studentId: existingStudent.id,
        studentName: input.name.trim(),
        username: input.username.trim().toLowerCase(),
        previousSchool: previousSchool || 'Belum Diisi',
        newSchool: effectiveSchool,
        changedAt: new Date().toISOString(),
        changedBy: session.role,
      };
      nextHistory = [log, ...nextHistory];
    }

    const nextProgress: StudentProgress = {
      ...baseProgress,
      ...(effectiveSchool ? { schoolName: effectiveSchool } : {}),
      schoolHistory: nextHistory,
      updatedAt: new Date().toISOString(),
    };

    const payload = serializeStudentPayload({
      id,
      name: input.name,
      username: input.username,
      kelas: input.kelas,
      schoolName: effectiveSchool,
      password: input.password,
      progress: nextProgress,
    });

    const res = await callGas<Record<string, unknown>>('upsertStudent', payload);
    const rawStudent = res.student ?? res.data ?? payload;
    const saved = normalizeGasStudent({
      ...payload,
      ...rawStudent,
      nama_sekolah: effectiveSchool,
      schoolName: effectiveSchool,
      progress: nextProgress,
    });

    updateCachedGasData((cur) => {
      const exists = cur.students.some((s) => s.id === saved.id);
      const students = exists
        ? cur.students.map((s) => (s.id === saved.id ? saved : s))
        : [saved, ...cur.students];
      const quizResults = cur.quizResults.map((qr) =>
        qr.studentId === saved.id || qr.username.toLowerCase() === saved.username.toLowerCase()
          ? { ...qr, schoolName: saved.schoolName }
          : qr
      );
      return {
        ...cur,
        students,
        quizResults,
        schoolChangeLogs: collectSchoolChangeLogs(students),
      };
    });

    return saved;
  },

  async bulkUpsertStudents(
    rows: Array<{
      name: string;
      username: string;
      kelas: string;
      schoolName: string;
      password: string;
    }>,
    session?: AuthSession
  ): Promise<{ students: StudentSummary[]; count: number }> {
    const existing = readCachedGasData()?.students ?? [];
    const byUsername = new Map(existing.map((s) => [s.username.toLowerCase(), s]));

    const payloads = rows.map((row) => {
      const prev = byUsername.get(row.username.toLowerCase());
      let resolvedSchool = formatSchoolName(row.schoolName);

      if (session?.role === 'guru') {
        const teacherSchool = formatSchoolName(session.user.schoolName);
        if (!teacherSchool) {
          throw new Error('Akun Guru belum ditautkan ke sekolah.');
        }
        if (prev && prev.schoolName && !isSameSchool(prev.schoolName, teacherSchool)) {
          throw new Error(
            `Peserta didik "${row.username}" terdaftar di sekolah lain dan tidak dapat diubah oleh Guru.`
          );
        }
        resolvedSchool = teacherSchool;
      } else {
        const schoolCheck = validateSchoolName(resolvedSchool);
        if (!schoolCheck.valid) {
          throw new Error(`Baris "${row.name}": ${schoolCheck.error}`);
        }
        resolvedSchool = schoolCheck.normalized;
      }

      const prevProgress = prev?.progress ?? createEmptyProgress(resolvedSchool);
      return serializeStudentPayload({
        id: prev?.id ?? generateId('STU'),
        name: row.name,
        username: row.username,
        kelas: row.kelas,
        schoolName: resolvedSchool,
        password: row.password,
        progress: {
          ...prevProgress,
          schoolName: resolvedSchool,
        },
      });
    });

    await callGas('bulkUpsertStudents', { students: payloads });

    const normalizedRows = payloads.map(normalizeGasStudent);
    updateCachedGasData((cur) => {
      const map = new Map(cur.students.map((s) => [s.username.toLowerCase(), s]));
      normalizedRows.forEach((stu) => map.set(stu.username.toLowerCase(), stu));
      const students = Array.from(map.values());
      return {
        ...cur,
        students,
        schoolChangeLogs: collectSchoolChangeLogs(students),
      };
    });

    return { students: normalizedRows, count: normalizedRows.length };
  },

  async deleteStudent(studentId: string, session?: AuthSession): Promise<{ ok: boolean }> {
    if (session?.role === 'guru') {
      const stu = readCachedGasData()?.students.find((s) => s.id === studentId);
      if (!stu || !isSameSchool(stu.schoolName, session.user.schoolName)) {
        throw new Error('Akses ditolak. Anda hanya dapat menghapus peserta didik dari sekolah Anda.');
      }
    }
    await callGas('deleteStudent', { student_id: studentId, id: studentId });
    updateCachedGasData((cur) => {
      const students = cur.students.filter((s) => s.id !== studentId);
      return {
        ...cur,
        students,
        schoolChangeLogs: collectSchoolChangeLogs(students),
      };
    });
    return { ok: true };
  },

  async updateStudentSchool(
    session: AuthSession,
    nextSchoolRaw: string
  ): Promise<{ schoolName: string; progress: StudentProgress; log: SchoolChangeLog | null }> {
    if (session.role !== 'student' || session.isGuestPreview) {
      throw new Error('Hanya peserta didik terdaftar yang dapat mengubah nama sekolah profil.');
    }
    const check = validateSchoolName(nextSchoolRaw);
    if (!check.valid) {
      throw new Error(check.error);
    }

    const cachedStudent = readCachedGasData()?.students.find(
      (s) => s.id === session.user.id || s.username === session.user.username
    );
    const currentSchool = formatSchoolName(
      cachedStudent?.schoolName || session.user.schoolName || session.progress?.schoolName
    );
    const baseProgress = cachedStudent?.progress ?? session.progress ?? createEmptyProgress(check.normalized);

    let log: SchoolChangeLog | null = null;
    const existingHistory = baseProgress.schoolHistory ?? [];
    if (!isSameSchool(currentSchool, check.normalized)) {
      log = {
        id: generateId('SCH'),
        studentId: session.user.id,
        studentName: cachedStudent?.name ?? session.user.name,
        username: cachedStudent?.username ?? session.user.username,
        previousSchool: currentSchool || 'Belum Diisi',
        newSchool: check.normalized,
        changedAt: new Date().toISOString(),
        changedBy: 'student',
      };
    }

    const nextProgress: StudentProgress = {
      ...baseProgress,
      schoolName: check.normalized,
      schoolHistory: log ? [log, ...existingHistory] : existingHistory,
      updatedAt: new Date().toISOString(),
    };

    await this.upsertStudent({
      id: session.user.id,
      name: cachedStudent?.name ?? session.user.name,
      username: cachedStudent?.username ?? session.user.username,
      kelas: cachedStudent?.kelas ?? session.user.kelas ?? '6A',
      schoolName: check.normalized,
      progress: nextProgress,
    });

    return {
      schoolName: check.normalized,
      progress: nextProgress,
      log,
    };
  },

  async updateStudentChapter(
    session: AuthSession,
    chapterId: number
  ): Promise<{ progress: StudentProgress }> {
    const cachedStudent = readCachedGasData()?.students.find((s) => s.id === session.user.id);
    const currentSchool = formatSchoolName(
      cachedStudent?.schoolName || session.user.schoolName || session.progress?.schoolName
    );
    const currentProgress = session.progress ?? createEmptyProgress(currentSchool);
    const nextProgress: StudentProgress = {
      ...currentProgress,
      ...(currentSchool ? { schoolName: currentSchool } : {}),
      lastStudiedChapter: chapterId,
      updatedAt: new Date().toISOString(),
    };

    await this.upsertStudent({
      id: session.user.id,
      name: cachedStudent?.name ?? session.user.name,
      username: cachedStudent?.username ?? session.user.username,
      kelas: cachedStudent?.kelas ?? session.user.kelas ?? '6A',
      schoolName: currentSchool,
      progress: nextProgress,
    });

    return { progress: nextProgress };
  },

  async submitQuizResult(
    session: AuthSession,
    submission: QuizSubmissionPayload
  ): Promise<{ progress: StudentProgress; result: QuizResultRecord }> {
    const cachedStudent = readCachedGasData()?.students.find((s) => s.id === session.user.id);
    const studentSchool = formatSchoolName(
      submission.schoolName ||
        cachedStudent?.schoolName ||
        session.user.schoolName ||
        session.progress?.schoolName
    );
    const currentProgress = session.progress ?? createEmptyProgress(studentSchool);
    const nextProgress = applyQuizSubmission(
      currentProgress,
      submission.chapterId,
      submission.score
    );
    if (studentSchool) {
      nextProgress.schoolName = studentSchool;
    }

    const submittedAt = new Date().toISOString();
    const resultId = generateId('RES');

    const payload = {
      result_id: resultId,
      id: resultId,
      student_id: session.user.id,
      studentId: session.user.id,
      username: session.user.username,
      nama_lengkap: session.user.name,
      kelas: session.user.kelas ?? '6A',
      nama_sekolah: studentSchool,
      schoolName: studentSchool,
      sekolah: studentSchool,
      chapter_id: submission.chapterId,
      chapterId: submission.chapterId,
      chapter_title: submission.chapterTitle,
      chapterTitle: submission.chapterTitle,
      score: submission.score,
      nilai: submission.score,
      correct_count: submission.correctCount,
      correctCount: submission.correctCount,
      wrong_count: submission.wrongCount,
      wrongCount: submission.wrongCount,
      total_questions: submission.totalQuestions,
      totalQuestions: submission.totalQuestions,
      details: submission.details,
      submitted_at: submittedAt,
      total_poin: nextProgress.xp,
      level: nextProgress.level,
      bab_selesai: nextProgress.completedChapters,
      badges: nextProgress.badgesUnlocked,
      quiz_scores: nextProgress.quizScores,
      exam_scores: getEffectiveExamScores(nextProgress),
      eval_score: nextProgress.evalScore,
      last_studied_chapter: nextProgress.lastStudiedChapter,
      progress: nextProgress,
    };

    await callGas('submitQuizResult', payload);

    const record = normalizeGasQuizResult(payload);
    updateCachedGasData((cur) => {
      const students = cur.students.map((s) =>
        s.id === session.user.id
          ? {
              ...s,
              schoolName: studentSchool || s.schoolName,
              progress: nextProgress,
            }
          : s
      );
      return {
        ...cur,
        students,
        quizResults: [record, ...cur.quizResults],
      };
    });

    return { progress: nextProgress, result: record };
  },

  async resetStudentProgress(session: AuthSession): Promise<{ progress: StudentProgress }> {
    const cachedStudent = readCachedGasData()?.students.find((s) => s.id === session.user.id);
    const currentSchool = formatSchoolName(
      cachedStudent?.schoolName || session.user.schoolName || session.progress?.schoolName
    );
    const empty: StudentProgress = {
      ...createEmptyProgress(currentSchool),
      schoolHistory: cachedStudent?.progress.schoolHistory ?? session.progress?.schoolHistory ?? [],
    };
    await this.upsertStudent({
      id: session.user.id,
      name: session.user.name,
      username: session.user.username,
      kelas: session.user.kelas ?? '6A',
      schoolName: currentSchool,
      progress: empty,
    });
    return { progress: empty };
  },

  async uploadImage(
    input: {
      base64: string;
      fileName: string;
      mimeType: string;
    },
    session?: AuthSession
  ): Promise<{ imageUrl: string }> {
    assertStaffAccess(session);
    const res = await callGas<Record<string, unknown>>('uploadImage', {
      base64: input.base64,
      fileName: input.fileName,
      mimeType: input.mimeType,
    });

    const rawUrl =
      res.url ??
      res.fileUrl ??
      res.imageUrl ??
      res.data?.url ??
      res.data?.fileUrl ??
      res.data?.imageUrl;

    const safeUrl = sanitizeImageUrl(rawUrl);
    if (!safeUrl) {
      throw new Error('URL gambar tidak valid atau kosong.');
    }
    return { imageUrl: safeUrl };
  },

  async upsertQuestion(
    payload: QuestionPayload,
    session?: AuthSession
  ): Promise<{ question: QuizQuestion }> {
    assertStaffAccess(session);
    const id = payload.id?.trim() || generateId('q_custom');
    const serialized = serializeQuestionPayload(id, payload);
    const res = await callGas<Record<string, unknown>>('upsertQuestion', serialized);

    const rawQuestion = res.question ?? res.data ?? serialized;
    const saved =
      normalizeGasQuestion({ ...serialized, ...rawQuestion }) ??
      normalizeGasQuestion(serialized);

    if (!saved) {
      throw new Error('Data soal tidak valid untuk disimpan.');
    }

    updateCachedGasData((cur) => {
      const exists = cur.questions.some((q) => q.id === saved.id);
      const questions = exists
        ? cur.questions.map((q) => (q.id === saved.id ? saved : q))
        : [saved, ...cur.questions];
      const deletedQuestionIds = cur.settings.deletedQuestionIds.filter((d) => d !== saved.id);
      return {
        ...cur,
        questions,
        settings: { ...cur.settings, deletedQuestionIds },
      };
    });

    return { question: saved };
  },

  async deleteQuestion(
    questionId: string,
    currentSettings?: AppSettings,
    session?: AuthSession
  ): Promise<{ ok: boolean }> {
    assertStaffAccess(session);
    await callGas('deleteQuestion', { id: questionId, question_id: questionId });

    const isDefaultBuiltIn = buildInitialQuestionBank().some((q) => q.id === questionId);
    if (isDefaultBuiltIn) {
      const baseSettings = currentSettings ?? readCachedGasData()?.settings ?? DEFAULT_APP_SETTINGS;
      const nextDeleted = Array.from(new Set([...baseSettings.deletedQuestionIds, questionId]));
      const nextSettings = { ...baseSettings, deletedQuestionIds: nextDeleted };
      if (!session || session.role === 'admin_master') {
        await this.saveSettings(nextSettings, session);
      } else {
        updateCachedGasData((cur) => ({ ...cur, settings: nextSettings }));
      }
    }

    updateCachedGasData((cur) => ({
      ...cur,
      questions: cur.questions.filter((q) => q.id !== questionId),
    }));
    return { ok: true };
  },

  async saveSettings(
    settings: AppSettings,
    session?: AuthSession
  ): Promise<{ settings: AppSettings }> {
    assertMasterAdminAccess(session);
    const normalized = normalizeGasSettings(settings);
    await callGas('saveSettings', {
      ...normalized,
      nama_sekolah: normalized.schoolName,
      tahun_ajaran: normalized.academicYear,
      kkm: normalized.passingScore,
      izinkan_daftar: normalized.allowStudentRegistration,
      soal_dihapus: normalized.deletedQuestionIds,
      sekolah_guru: normalized.teacherSchools ?? {},
    });

    updateCachedGasData((cur) => ({
      ...cur,
      settings: normalized,
    }));

    return { settings: normalized };
  },
};
