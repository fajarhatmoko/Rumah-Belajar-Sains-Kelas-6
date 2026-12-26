import { EXAM_PACKAGE_MAP } from '../data/examPackages';
import type {
  AdminAccount,
  AppSettings,
  ChapterTarget,
  ExamTarget,
  KategoriStatement,
  QuestionType,
  QuizAnswerDetail,
  QuizQuestion,
  QuizResultRecord,
  SchoolChangeLog,
  StudentProgress,
  StudentSummary,
} from '../types';
import { computeStudentStats, computeUnlockedBadges, isExamTarget } from './learningLogic';
import { formatSchoolName, normalizeStaffRole } from './multiSchool';

export function normalizeChapterTarget(raw: unknown): ChapterTarget | null {
  if (typeof raw === 'string') {
    const normalized = raw.trim().toLowerCase();
    if (isExamTarget(normalized)) {
      return normalized;
    }
    const num = Number(normalized);
    if (Number.isInteger(num) && num >= 1 && num <= 24) {
      return num;
    }
    return null;
  }
  if (typeof raw === 'number' && Number.isInteger(raw) && raw >= 1 && raw <= 24) {
    return raw;
  }
  return null;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  schoolName: 'Rumah Belajar Sains Kelas 6',
  academicYear: '2026/2027',
  passingScore: 70,
  allowStudentRegistration: true,
  deletedQuestionIds: [],
  teacherSchools: {},
};

export function createEmptyProgress(schoolName = ''): StudentProgress {
  const cleanSchool = formatSchoolName(schoolName);
  return {
    xp: 0,
    level: 1,
    completedChapters: [],
    quizScores: {},
    examScores: {},
    badgesUnlocked: [],
    lastStudiedChapter: 1,
    evalScore: null,
    ...(cleanSchool ? { schoolName: cleanSchool } : {}),
    schoolHistory: [],
    updatedAt: new Date().toISOString(),
  };
}

export function safeJsonParse<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined || value === '') return fallback;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    try {
      return JSON.parse(trimmed) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function parseNumberList(value: unknown): number[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => Number(item))
      .filter((n) => Number.isInteger(n) && n >= 0);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      const parsed = safeJsonParse<unknown[]>(trimmed, []);
      return Array.isArray(parsed)
        ? parsed.map(Number).filter((n) => Number.isInteger(n) && n >= 0)
        : [];
    }
    return trimmed
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isInteger(n) && n >= 0);
  }
  return [];
}

function parseStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item ?? '').trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      const parsed = safeJsonParse<unknown[]>(trimmed, []);
      return Array.isArray(parsed)
        ? parsed.map((item) => String(item ?? '').trim()).filter(Boolean)
        : [];
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function validateGasUrl(rawUrl: string): { ok: true; url: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, error: 'URL Google Apps Script wajib diisi.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'Format URL tidak valid.' };
  }
  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'URL endpoint harus menggunakan protokol HTTPS.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.startsWith('192.168.') ||
    host.startsWith('10.')
  ) {
    return { ok: false, error: 'Host lokal atau jaringan privat tidak diizinkan.' };
  }
  return { ok: true, url: parsed.toString() };
}

export function sanitizeImageUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (
    (trimmed.startsWith('/assets/') || trimmed.startsWith('/api/uploads/')) &&
    !trimmed.startsWith('//')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function stripDataUrlBase64(dataUrl: string): { base64: string; mimeType: string } {
  const match = /^data:([^;]+);base64,(.+)$/i.exec(dataUrl.trim());
  if (!match) {
    return { base64: dataUrl.trim(), mimeType: 'image/jpeg' };
  }
  return {
    mimeType: match[1] || 'image/jpeg',
    base64: match[2] || '',
  };
}

function firstNonEmptyString(...values: unknown[]): string {
  for (const val of values) {
    if (val === null || val === undefined) continue;
    const str = String(val).trim();
    if (str) return str;
  }
  return '';
}

export function normalizeGasAdmin(
  raw: Record<string, unknown>,
  teacherSchools?: Record<string, string>
): AdminAccount {
  const username = firstNonEmptyString(raw.username).toLowerCase();
  const schoolsMap =
    teacherSchools && typeof teacherSchools === 'object' && !Array.isArray(teacherSchools)
      ? teacherSchools
      : undefined;
  const schoolName = formatSchoolName(
    firstNonEmptyString(
      raw.nama_sekolah,
      raw.schoolName,
      raw.school_name,
      raw.sekolah,
      schoolsMap?.[username]
    )
  );
  return {
    id: firstNonEmptyString(raw.admin_id, raw.id, username, 'adm'),
    username,
    name: firstNonEmptyString(raw.nama_lengkap, raw.name, raw.username, 'Admin'),
    role: normalizeStaffRole(firstNonEmptyString(raw.role, 'admin_master')),
    schoolName,
    createdAt: firstNonEmptyString(raw.created_at, raw.createdAt) || new Date().toISOString(),
    lastLogin: firstNonEmptyString(raw.last_login, raw.lastLogin),
  };
}

export function normalizeGasStudent(raw: Record<string, unknown>): StudentSummary {
  const rawProgress = safeJsonParse<Partial<StudentProgress>>(raw.progress, {});
  const completedFromRow = parseNumberList(raw.bab_selesai ?? raw.completedChapters);
  const completedFromProgress = Array.isArray(rawProgress.completedChapters)
    ? rawProgress.completedChapters.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 24)
    : [];
  const completedChapters = Array.from(
    new Set(completedFromProgress.length > 0 ? completedFromProgress : completedFromRow)
  ).sort((a, b) => a - b);

  const badgesFromRow = parseStringList(raw.badges ?? raw.badgesUnlocked);
  const badgesFromProgress = Array.isArray(rawProgress.badgesUnlocked)
    ? rawProgress.badgesUnlocked.map(String)
    : [];
  const rawScores = safeJsonParse<Record<string, unknown>>(
    raw.quiz_scores ?? raw.quizScores ?? rawProgress.quizScores,
    {}
  );
  const quizScores: Record<number, number> = {};
  Object.entries(rawScores).forEach(([k, v]) => {
    const chId = Number(k);
    const sc = Number(v);
    if (Number.isInteger(chId) && chId >= 1 && chId <= 24 && Number.isFinite(sc)) {
      quizScores[chId] = Math.max(0, Math.min(100, Math.round(sc)));
    }
  });

  const xpRaw = Number(rawProgress.xp ?? raw.total_poin ?? raw.xp ?? 0);
  const xp = Number.isFinite(xpRaw) && xpRaw >= 0 ? Math.round(xpRaw) : 0;

  const rawExamScores = safeJsonParse<Record<string, unknown>>(
    raw.exam_scores ?? raw.examScores ?? rawProgress.examScores,
    {}
  );
  const examScores: Partial<Record<ExamTarget, number>> = {};
  Object.entries(rawExamScores).forEach(([k, v]) => {
    const keyLower = k.trim().toLowerCase();
    const sc = Number(v);
    if (isExamTarget(keyLower) && Number.isFinite(sc)) {
      examScores[keyLower] = Math.max(0, Math.min(100, Math.round(sc)));
    }
  });

  const evalRaw = rawProgress.evalScore ?? raw.eval_score ?? raw.evalScore;
  let evalScore =
    evalRaw !== null && evalRaw !== undefined && evalRaw !== '' && Number.isFinite(Number(evalRaw))
      ? Math.max(0, Math.min(100, Math.round(Number(evalRaw))))
      : null;

  if (evalScore !== null && examScores.eval === undefined) {
    examScores.eval = evalScore;
  } else if (evalScore === null && typeof examScores.eval === 'number') {
    evalScore = examScores.eval;
  }

  const lastChapterRaw = Number(rawProgress.lastStudiedChapter ?? raw.last_studied_chapter ?? 1);
  const lastStudiedChapter =
    Number.isInteger(lastChapterRaw) && lastChapterRaw >= 1 && lastChapterRaw <= 24
      ? lastChapterRaw
      : 1;

  const rawHistory = safeJsonParse<unknown[]>(
    rawProgress.schoolHistory ?? raw.school_history ?? raw.schoolHistory,
    []
  );
  const schoolHistory: SchoolChangeLog[] = Array.isArray(rawHistory)
    ? rawHistory
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map((item, idx): SchoolChangeLog => {
          const changedBy: SchoolChangeLog['changedBy'] =
            item.changedBy === 'guru' || item.changedBy === 'admin_master'
              ? item.changedBy
              : 'student';
          return {
            id: firstNonEmptyString(item.id, `schlog_${idx}`),
            studentId: firstNonEmptyString(item.studentId, raw.student_id, raw.id),
            studentName: firstNonEmptyString(item.studentName, raw.nama_lengkap, raw.name),
            username: firstNonEmptyString(item.username, raw.username).toLowerCase(),
            previousSchool: formatSchoolName(firstNonEmptyString(item.previousSchool)),
            newSchool: formatSchoolName(firstNonEmptyString(item.newSchool)),
            changedAt: firstNonEmptyString(item.changedAt) || new Date().toISOString(),
            changedBy,
          };
        })
        .filter((entry) => entry.newSchool.length > 0)
    : [];

  const resolvedSchoolName = formatSchoolName(
    firstNonEmptyString(
      raw.nama_sekolah,
      raw.schoolName,
      raw.school_name,
      raw.sekolah,
      raw.asal_sekolah,
      rawProgress.schoolName
    )
  );

  const baseProgress: StudentProgress = {
    xp,
    level: Math.max(1, Math.floor(xp / 150) + 1),
    completedChapters,
    quizScores,
    examScores,
    badgesUnlocked: Array.from(
      new Set(badgesFromProgress.length > 0 ? badgesFromProgress : badgesFromRow)
    ),
    lastStudiedChapter,
    evalScore,
    ...(resolvedSchoolName ? { schoolName: resolvedSchoolName } : {}),
    schoolHistory,
    updatedAt: String(rawProgress.updatedAt ?? raw.updated_at ?? raw.updatedAt ?? new Date().toISOString()),
  };
  baseProgress.badgesUnlocked = computeUnlockedBadges(baseProgress);
  baseProgress.level = computeStudentStats(baseProgress).level;

  const hasPassword =
    raw.hasPassword !== undefined
      ? Boolean(raw.hasPassword)
      : Boolean(String(raw.password ?? raw.pin ?? raw.password_hash ?? '').trim() || raw.student_id || raw.id);

  const username = firstNonEmptyString(raw.username, raw.nis, raw.student_id).toLowerCase();

  return {
    id: firstNonEmptyString(raw.student_id, raw.id, username, 'stu'),
    name: firstNonEmptyString(raw.nama_lengkap, raw.name),
    username,
    kelas: firstNonEmptyString(raw.kelas, '6A').toUpperCase(),
    schoolName: resolvedSchoolName,
    hasPassword,
    createdAt: firstNonEmptyString(raw.created_at, raw.createdAt) || new Date().toISOString(),
    progress: baseProgress,
  };
}

export function normalizeGasQuestion(raw: Record<string, unknown>): QuizQuestion | null {
  const id = String(raw.question_id ?? raw.id ?? '').trim();
  if (!id) return null;

  const rawChapter = raw.chapter_id ?? raw.chapterId;
  const chapterId = normalizeChapterTarget(rawChapter);
  if (chapterId === null) {
    return null;
  }

  const rawType = String(raw.type ?? raw.tipe_soal ?? 'pg').trim().toLowerCase();
  const type: QuestionType =
    rawType === 'mcma' || rawType === 'kategori' || rawType === 'pg' ? rawType : 'pg';

  const question = String(raw.question ?? raw.pertanyaan ?? '').trim();
  if (!question) return null;

  const indicator = String(raw.indicator ?? raw.indikator ?? 'Literasi Sains').trim();
  const cognitive = String(raw.cognitive ?? raw.kognitif ?? 'C3 (Menerapkan)').trim();
  const explanation = String(raw.explanation ?? raw.pembahasan ?? '').trim();
  const imageUrl = sanitizeImageUrl(raw.gambar_url ?? raw.imageUrl ?? raw.image_url);

  if (type === 'pg') {
    const parsedOpts = safeJsonParse<unknown[]>(raw.options ?? raw.pilihan, []);
    const options = Array.isArray(parsedOpts) ? parsedOpts.map((o) => String(o ?? '')) : [];
    const key = Number(raw.key ?? raw.kunci ?? 0);
    return {
      id,
      chapterId,
      type: 'pg',
      indicator,
      cognitive,
      question,
      imageUrl,
      options,
      key: Number.isInteger(key) && key >= 0 ? key : 0,
      explanation,
      isCustom: raw.isCustom !== undefined ? Boolean(raw.isCustom) : true,
    };
  }

  if (type === 'mcma') {
    const parsedOpts = safeJsonParse<unknown[]>(raw.options ?? raw.pilihan, []);
    const options = Array.isArray(parsedOpts) ? parsedOpts.map((o) => String(o ?? '')) : [];
    const parsedKeys = safeJsonParse<unknown[]>(raw.keys ?? raw.kunci_mcma, []);
    const keys = Array.isArray(parsedKeys)
      ? parsedKeys.map(Number).filter((k) => Number.isInteger(k) && k >= 0)
      : [];
    return {
      id,
      chapterId,
      type: 'mcma',
      indicator,
      cognitive,
      question,
      imageUrl,
      options,
      keys,
      explanation,
      isCustom: raw.isCustom !== undefined ? Boolean(raw.isCustom) : true,
    };
  }

  const parsedCats = safeJsonParse<unknown[]>(raw.categories ?? raw.kategori_label, ['Benar', 'Salah']);
  const categories: [string, string] = [
    String(parsedCats[0] ?? 'Benar'),
    String(parsedCats[1] ?? 'Salah'),
  ];
  const parsedStmts = safeJsonParse<Array<Record<string, unknown>>>(
    raw.statements ?? raw.pernyataan,
    []
  );
  const statements: KategoriStatement[] = Array.isArray(parsedStmts)
    ? parsedStmts.map((s) => ({
        text: String(s?.text ?? ''),
        answer: Number(s?.answer) === 1 ? 1 : 0,
      }))
    : [];

  return {
    id,
    chapterId,
    type: 'kategori',
    indicator,
    cognitive,
    question,
    imageUrl,
    categories,
    statements,
    explanation,
    isCustom: raw.isCustom !== undefined ? Boolean(raw.isCustom) : true,
  };
}

export function normalizeGasQuizResult(
  raw: Record<string, unknown>,
  rowIndex?: number
): QuizResultRecord {
  const rawChapter = raw.chapter_id ?? raw.chapterId;
  const chapterId: ChapterTarget = normalizeChapterTarget(rawChapter) ?? 1;
  const details = safeJsonParse<QuizAnswerDetail[]>(raw.details ?? raw.detail_jawaban, []);
  const defaultTitle = isExamTarget(chapterId) ? EXAM_PACKAGE_MAP[chapterId].title : `Bab ${chapterId}`;
  const rawTimestamp = firstNonEmptyString(raw.submitted_at, raw.submittedAt, raw.timestamp);
  const submittedAt = rawTimestamp || new Date().toISOString();
  const explicitId = firstNonEmptyString(raw.result_id, raw.id);
  const studentKey = firstNonEmptyString(raw.student_id, raw.studentId, raw.username, 'stu');
  const fallbackId = `${studentKey}_${chapterId}_${rawTimestamp || 'row'}${
    rowIndex !== undefined ? `_${rowIndex}` : ''
  }`;

  return {
    id: explicitId || fallbackId,
    studentId: firstNonEmptyString(raw.student_id, raw.studentId),
    studentName: firstNonEmptyString(raw.nama_lengkap, raw.studentName, raw.username),
    username: firstNonEmptyString(raw.username),
    kelas: firstNonEmptyString(raw.kelas),
    schoolName: formatSchoolName(
      firstNonEmptyString(raw.nama_sekolah, raw.schoolName, raw.school_name, raw.sekolah)
    ),
    chapterId,
    chapterTitle: firstNonEmptyString(raw.chapter_title, raw.chapterTitle, defaultTitle),
    score: Number(raw.score ?? raw.nilai ?? 0) || 0,
    correctCount: Number(raw.correct_count ?? raw.correctCount ?? 0) || 0,
    wrongCount: Number(raw.wrong_count ?? raw.wrongCount ?? 0) || 0,
    totalQuestions: Number(raw.total_questions ?? raw.totalQuestions ?? 0) || 0,
    details: Array.isArray(details) ? details : [],
    submittedAt,
  };
}

export function ensureUniqueQuizResultIds(records: QuizResultRecord[]): QuizResultRecord[] {
  const seen = new Map<string, number>();
  return records.map((rec, idx) => {
    const baseId = rec.id.trim() || `${rec.studentId || rec.username || 'stu'}_${rec.chapterId}_${idx}`;
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    if (count === 0 && baseId === rec.id) {
      return rec;
    }
    return {
      ...rec,
      id: count === 0 ? baseId : `${baseId}_${count}`,
    };
  });
}

export function normalizeGasSettings(raw: unknown): AppSettings {
  const obj = safeJsonParse<Record<string, unknown>>(raw, {});
  const rawPassing = Number(obj.passingScore ?? obj.kkm ?? DEFAULT_APP_SETTINGS.passingScore);
  const passingScore =
    Number.isFinite(rawPassing) && rawPassing >= 10 && rawPassing <= 100
      ? Math.round(rawPassing)
      : DEFAULT_APP_SETTINGS.passingScore;

  const allowStudentRegistration =
    obj.allowStudentRegistration !== undefined
      ? Boolean(obj.allowStudentRegistration === true || obj.allowStudentRegistration === 'true')
      : obj.izinkan_daftar !== undefined
      ? Boolean(obj.izinkan_daftar === true || obj.izinkan_daftar === 'true')
      : DEFAULT_APP_SETTINGS.allowStudentRegistration;

  const rawTeacherSchools = safeJsonParse<Record<string, unknown>>(
    obj.teacherSchools ?? obj.sekolah_guru,
    {}
  );
  const teacherSchools: Record<string, string> = {};
  if (rawTeacherSchools && typeof rawTeacherSchools === 'object') {
    Object.entries(rawTeacherSchools).forEach(([k, v]) => {
      const key = k.trim().toLowerCase();
      const val = formatSchoolName(String(v ?? ''));
      if (key && val) teacherSchools[key] = val;
    });
  }

  return {
    schoolName: String(obj.schoolName ?? obj.nama_sekolah ?? DEFAULT_APP_SETTINGS.schoolName).trim() || DEFAULT_APP_SETTINGS.schoolName,
    academicYear: String(obj.academicYear ?? obj.tahun_ajaran ?? DEFAULT_APP_SETTINGS.academicYear).trim() || DEFAULT_APP_SETTINGS.academicYear,
    passingScore,
    allowStudentRegistration,
    deletedQuestionIds: parseStringList(obj.deletedQuestionIds ?? obj.soal_dihapus),
    teacherSchools,
  };
}

export function mergeQuestionBank(
  defaultQuestions: QuizQuestion[],
  sheetQuestions: QuizQuestion[],
  deletedIds: string[] = []
): QuizQuestion[] {
  const deletedSet = new Set(deletedIds);
  const sheetById = new Map<string, QuizQuestion>();
  const newCustomQuestions: QuizQuestion[] = [];
  const defaultIds = new Set(defaultQuestions.map((q) => q.id));

  sheetQuestions.forEach((q) => {
    if (deletedSet.has(q.id)) return;
    if (defaultIds.has(q.id)) {
      if (/^\[[^\]]+\]\s/.test(q.question.trim())) return;
      sheetById.set(q.id, q);
    } else {
      newCustomQuestions.push(q);
    }
  });

  const mergedDefaults = defaultQuestions
    .filter((q) => !deletedSet.has(q.id))
    .map((q) => sheetById.get(q.id) ?? q);

  return [...newCustomQuestions, ...mergedDefaults];
}

export interface ParsedStudentImportRow {
  name: string;
  username: string;
  kelas: string;
  schoolName: string;
  password: string;
}

export interface StudentImportParseResult {
  rows: ParsedStudentImportRow[];
  skipped: Array<{ line: number; reason: string }>;
}

function splitDelimitedLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseStudentImportText(
  rawText: string,
  defaultSchoolName = ''
): StudentImportParseResult {
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { rows: [], skipped: [] };
  }

  const firstLine = lines[0];
  const delimiter = firstLine.includes('\t')
    ? '\t'
    : firstLine.includes(';')
    ? ';'
    : ',';

  const rows: ParsedStudentImportRow[] = [];
  const skipped: Array<{ line: number; reason: string }> = [];
  const seenUsernames = new Set<string>();
  const fallbackSchool = formatSchoolName(defaultSchoolName);

  lines.forEach((line, index) => {
    const cols = splitDelimitedLine(line, delimiter);
    const firstColLower = (cols[0] ?? '').toLowerCase();
    const secondColLower = (cols[1] ?? '').toLowerCase();

    // Auto-skip header row
    if (
      index === 0 &&
      (firstColLower.includes('nama') ||
        firstColLower === 'name' ||
        secondColLower.includes('username') ||
        secondColLower === 'nis')
    ) {
      return;
    }

    const name = (cols[0] ?? '').trim();
    const username = (cols[1] ?? '').trim().toLowerCase();
    const kelas = (cols[2] ?? '6A').trim().toUpperCase() || '6A';
    const hasFiveCols = cols.length >= 5;
    const schoolName = formatSchoolName(hasFiveCols ? cols[3] : fallbackSchool);
    const password = (hasFiveCols ? cols[4] : cols[3] ?? '1234').trim() || '1234';

    if (name.length < 2) {
      skipped.push({ line: index + 1, reason: 'Nama minimal 2 karakter.' });
      return;
    }
    if (!/^[a-z0-9._-]{3,24}$/.test(username)) {
      skipped.push({ line: index + 1, reason: `Username "${username}" tidak valid.` });
      return;
    }
    if (!schoolName || schoolName.length < 3) {
      skipped.push({
        line: index + 1,
        reason: 'Nama sekolah wajib diisi (kolom ke-4 atau pilih sekolah bawaan).',
      });
      return;
    }
    if (password.length < 4) {
      skipped.push({ line: index + 1, reason: 'Kata sandi minimal 4 karakter.' });
      return;
    }
    if (seenUsernames.has(username)) {
      skipped.push({ line: index + 1, reason: `Username "${username}" duplikat.` });
      return;
    }

    seenUsernames.add(username);
    rows.push({ name, username, kelas, schoolName, password });
  });

  return { rows, skipped };
}
