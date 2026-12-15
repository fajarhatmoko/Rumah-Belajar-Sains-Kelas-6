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

export const DEFAULT_GAS_URL =
  import.meta.env?.VITE_GAS_WEBAPP_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbyqhJOSjV8BkeikzCHnO-FbyX9_hxv_ROVrgcJ4mU4emZFMuXCr25UFREhAFHJaG1cw/exec';

const GAS_URL_OVERRIDE_KEY = 'rbs_gas_url_override';
const GAS_CACHE_KEY = 'rbs_gas_cache_v6';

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
}

export interface UpsertAdminInput {
  id?: string;
  username: string;
  name: string;
  role: string;
  password?: string;
}

export interface UpsertStudentInput {
  id?: string;
  name: string;
  username: string;
  kelas: string;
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

export function setGasUrlOverride(rawUrl: string): string {
  const check = validateGasUrl(rawUrl);
  if (!check.ok) {
    throw new Error(check.error);
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(GAS_URL_OVERRIDE_KEY, check.url);
  }
  return check.url;
}

export function resetGasUrlOverride(): string {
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
    return {
      admins: Array.isArray(parsed.admins) ? parsed.admins : [],
      students: parsed.students,
      quizResults: Array.isArray(parsed.quizResults)
        ? ensureUniqueQuizResultIds(parsed.quizResults)
        : [],
      questions: parsed.questions,
      settings: normalizeGasSettings(parsed.settings),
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
    throw new Error('Respons dari Google Apps Script bukan format JSON yang valid.');
  }

  if (!response.ok || parsed.success === false || parsed.ok === false) {
    throw new Error(
      parsed.error || parsed.message || `Permintaan ke Google Apps Script gagal (${response.status}).`
    );
  }

  return parsed;
}

function serializeStudentPayload(input: {
  id: string;
  name: string;
  username: string;
  kelas: string;
  password?: string;
  progress: StudentProgress;
}): Record<string, unknown> {
  return {
    student_id: input.id,
    id: input.id,
    username: input.username.trim().toLowerCase(),
    nama_lengkap: input.name.trim(),
    name: input.name.trim(),
    kelas: input.kelas.trim().toUpperCase(),
    ...(input.password ? { password: input.password, pin: input.password } : {}),
    total_poin: input.progress.xp,
    level: input.progress.level,
    bab_selesai: input.progress.completedChapters,
    completedChapters: input.progress.completedChapters,
    badges: input.progress.badgesUnlocked,
    badgesUnlocked: input.progress.badgesUnlocked,
    quiz_scores: input.progress.quizScores,
    exam_scores: getEffectiveExamScores(input.progress),
    eval_score: input.progress.evalScore,
    last_studied_chapter: input.progress.lastStudiedChapter,
    progress: input.progress,
    updated_at: input.progress.updatedAt,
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
  async ping(): Promise<{ ok: boolean; message: string; timestamp: string }> {
    const res = await callGas('ping', {});
    return {
      ok: true,
      message: res.message || 'Terhubung ke Google Sheets & Drive Database',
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
      const admins = Array.isArray(raw.admins) ? raw.admins.map(normalizeGasAdmin) : [];
      const quizResults = Array.isArray(raw.quizResults)
        ? ensureUniqueQuizResultIds(
            raw.quizResults.map((row, idx) => normalizeGasQuizResult(row, idx))
          )
        : [];
      const students = Array.isArray(raw.students) ? raw.students.map(normalizeGasStudent) : [];

      // Merge historical quizResults into student progress if sheet row omitted quizScores
      const resultsByStudent = new Map<string, QuizResultRecord[]>();
      quizResults.forEach((qr) => {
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
        };
        nextProgress.badgesUnlocked = computeUnlockedBadges(nextProgress);
        return {
          ...stu,
          progress: nextProgress,
        };
      });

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

      const normalized: GasAllData = {
        admins,
        students: hydratedStudents,
        quizResults,
        questions,
        settings,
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

  async loginAdmin(payload: { username: string; password: string }): Promise<AuthSession> {
    const res = await callGas<Record<string, unknown>>('loginAdmin', {
      username: payload.username.trim().toLowerCase(),
      password: payload.password,
    });

    const rawAdmin = res.admin ?? (res.data as Record<string, unknown> | undefined) ?? {};
    const admin = normalizeGasAdmin({
      ...rawAdmin,
      username: rawAdmin.username ?? payload.username.trim().toLowerCase(),
    });

    return {
      token: String(res.data?.token ?? `gas_admin_${admin.id || admin.username}`),
      role: 'admin',
      user: {
        id: admin.id || `adm_${admin.username}`,
        name: admin.name || 'Administrator / Guru',
        username: admin.username,
        adminRole: admin.role,
      },
    };
  },

  async upsertAdmin(input: UpsertAdminInput): Promise<AdminAccount> {
    const id = input.id?.trim() || generateId('ADM');
    const payload = {
      admin_id: id,
      id,
      username: input.username.trim().toLowerCase(),
      nama_lengkap: input.name.trim(),
      name: input.name.trim(),
      role: input.role.trim() || 'guru',
      ...(input.password?.trim() ? { password: input.password.trim() } : {}),
    };

    const res = await callGas<Record<string, unknown>>('upsertAdmin', payload);
    const rawAdmin = res.admin ?? res.data ?? payload;
    const saved = normalizeGasAdmin({ ...payload, ...rawAdmin });

    updateCachedGasData((cur) => {
      const exists = cur.admins.some((a) => a.id === saved.id || a.username === saved.username);
      const admins = exists
        ? cur.admins.map((a) => (a.id === saved.id || a.username === saved.username ? saved : a))
        : [...cur.admins, saved];
      return { ...cur, admins };
    });

    return saved;
  },

  async deleteAdmin(adminId: string): Promise<{ ok: boolean }> {
    await callGas('deleteAdmin', { admin_id: adminId, id: adminId });
    updateCachedGasData((cur) => ({
      ...cur,
      admins: cur.admins.filter((a) => a.id !== adminId),
    }));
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

    return {
      token: String(res.data?.token ?? `gas_stu_${student.id || student.username}`),
      role: 'student',
      user: {
        id: student.id,
        name: student.name,
        username: student.username,
        kelas: student.kelas,
      },
      progress: student.progress,
    };
  },

  async registerStudent(payload: {
    name: string;
    username: string;
    kelas: string;
    password: string;
  }): Promise<AuthSession> {
    const check = validateStudentRegistration(payload);
    if (!check.valid) {
      throw new Error(check.error);
    }

    const cached = readCachedGasData();
    if (cached && !cached.settings.allowStudentRegistration) {
      throw new Error('Pendaftaran mandiri siswa sedang dinonaktifkan oleh Admin.');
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
      password: check.normalized.password,
      progress: createEmptyProgress(),
    });

    return {
      token: `gas_stu_${student.id}`,
      role: 'student',
      user: {
        id: student.id,
        name: student.name,
        username: student.username,
        kelas: student.kelas,
      },
      progress: student.progress,
    };
  },

  async upsertStudent(input: UpsertStudentInput): Promise<StudentSummary> {
    const id = input.id?.trim() || generateId('STU');
    const progress = input.progress ?? createEmptyProgress();
    const payload = serializeStudentPayload({
      id,
      name: input.name,
      username: input.username,
      kelas: input.kelas,
      password: input.password,
      progress,
    });

    const res = await callGas<Record<string, unknown>>('upsertStudent', payload);
    const rawStudent = res.student ?? res.data ?? payload;
    const saved = normalizeGasStudent({ ...payload, ...rawStudent });

    updateCachedGasData((cur) => {
      const exists = cur.students.some((s) => s.id === saved.id);
      const students = exists
        ? cur.students.map((s) => (s.id === saved.id ? saved : s))
        : [saved, ...cur.students];
      return { ...cur, students };
    });

    return saved;
  },

  async bulkUpsertStudents(
    rows: Array<{ name: string; username: string; kelas: string; password: string }>
  ): Promise<{ students: StudentSummary[]; count: number }> {
    const existing = readCachedGasData()?.students ?? [];
    const byUsername = new Map(existing.map((s) => [s.username.toLowerCase(), s]));

    const payloads = rows.map((row) => {
      const prev = byUsername.get(row.username.toLowerCase());
      return serializeStudentPayload({
        id: prev?.id ?? generateId('STU'),
        name: row.name,
        username: row.username,
        kelas: row.kelas,
        password: row.password,
        progress: prev?.progress ?? createEmptyProgress(),
      });
    });

    await callGas('bulkUpsertStudents', { students: payloads });

    const normalizedRows = payloads.map(normalizeGasStudent);
    updateCachedGasData((cur) => {
      const map = new Map(cur.students.map((s) => [s.username.toLowerCase(), s]));
      normalizedRows.forEach((stu) => map.set(stu.username.toLowerCase(), stu));
      return { ...cur, students: Array.from(map.values()) };
    });

    return { students: normalizedRows, count: normalizedRows.length };
  },

  async deleteStudent(studentId: string): Promise<{ ok: boolean }> {
    await callGas('deleteStudent', { student_id: studentId, id: studentId });
    updateCachedGasData((cur) => ({
      ...cur,
      students: cur.students.filter((s) => s.id !== studentId),
    }));
    return { ok: true };
  },

  async updateStudentChapter(
    session: AuthSession,
    chapterId: number
  ): Promise<{ progress: StudentProgress }> {
    const currentProgress = session.progress ?? createEmptyProgress();
    const nextProgress: StudentProgress = {
      ...currentProgress,
      lastStudiedChapter: chapterId,
      updatedAt: new Date().toISOString(),
    };

    const cachedStudent = readCachedGasData()?.students.find((s) => s.id === session.user.id);
    await this.upsertStudent({
      id: session.user.id,
      name: cachedStudent?.name ?? session.user.name,
      username: cachedStudent?.username ?? session.user.username,
      kelas: cachedStudent?.kelas ?? session.user.kelas ?? '6A',
      progress: nextProgress,
    });

    return { progress: nextProgress };
  },

  async submitQuizResult(
    session: AuthSession,
    submission: QuizSubmissionPayload
  ): Promise<{ progress: StudentProgress; result: QuizResultRecord }> {
    const currentProgress = session.progress ?? createEmptyProgress();
    const nextProgress = applyQuizSubmission(
      currentProgress,
      submission.chapterId,
      submission.score
    );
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
        s.id === session.user.id ? { ...s, progress: nextProgress } : s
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
    const empty = createEmptyProgress();
    await this.upsertStudent({
      id: session.user.id,
      name: session.user.name,
      username: session.user.username,
      kelas: session.user.kelas ?? '6A',
      progress: empty,
    });
    return { progress: empty };
  },

  async uploadImage(input: {
    base64: string;
    fileName: string;
    mimeType: string;
  }): Promise<{ imageUrl: string }> {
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
      throw new Error('URL gambar dari Google Drive tidak valid atau kosong.');
    }
    return { imageUrl: safeUrl };
  },

  async upsertQuestion(payload: QuestionPayload): Promise<{ question: QuizQuestion }> {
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

  async deleteQuestion(questionId: string, currentSettings?: AppSettings): Promise<{ ok: boolean }> {
    await callGas('deleteQuestion', { id: questionId, question_id: questionId });

    const isDefaultBuiltIn = buildInitialQuestionBank().some((q) => q.id === questionId);
    if (isDefaultBuiltIn) {
      const baseSettings = currentSettings ?? readCachedGasData()?.settings ?? DEFAULT_APP_SETTINGS;
      const nextDeleted = Array.from(new Set([...baseSettings.deletedQuestionIds, questionId]));
      await this.saveSettings({ ...baseSettings, deletedQuestionIds: nextDeleted });
    }

    updateCachedGasData((cur) => ({
      ...cur,
      questions: cur.questions.filter((q) => q.id !== questionId),
    }));
    return { ok: true };
  },

  async saveSettings(settings: AppSettings): Promise<{ settings: AppSettings }> {
    const normalized = normalizeGasSettings(settings);
    await callGas('saveSettings', {
      ...normalized,
      nama_sekolah: normalized.schoolName,
      tahun_ajaran: normalized.academicYear,
      kkm: normalized.passingScore,
      izinkan_daftar: normalized.allowStudentRegistration,
      soal_dihapus: normalized.deletedQuestionIds,
    });

    updateCachedGasData((cur) => ({
      ...cur,
      settings: normalized,
    }));

    return { settings: normalized };
  },
};
