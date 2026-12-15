import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildInitialQuestionBank } from '../src/data/curriculum';
import type {
  ChapterTarget,
  KategoriStatement,
  QuestionType,
  QuizQuestion,
  StudentProgress,
  StudentSummary,
  UserRole,
} from '../src/types';
import { applyQuizSubmission, isExamTarget, validateStudentRegistration } from '../src/utils/learningLogic';

export interface StoredStudent {
  id: string;
  name: string;
  username: string;
  kelas: string;
  passwordHash: string | null;
  createdAt: string;
  progress: StudentProgress;
}

export interface StoreData {
  adminPasswordHash: string | null;
  students: StoredStudent[];
  questions: QuizQuestion[];
  customQuestions?: QuizQuestion[];
}

export interface TokenPayload {
  sub: string;
  role: UserRole;
  name: string;
  username: string;
  kelas?: string;
  exp: number;
}

export interface QuestionUpsertInput {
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

const DEFAULT_FALLBACK_SECRET = crypto.randomBytes(32);
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const SAFE_UPLOAD_FILENAME_RE = /^[a-f0-9-]+\.(png|jpg|webp)$/i;
const SAFE_UPLOAD_URL_RE = /^\/(api\/uploads|assets)\/[a-zA-Z0-9_/-]+\.(png|jpg|webp)$/i;

function getSigningSecret(): Buffer {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return Buffer.from(envSecret, 'utf8');
  }
  return DEFAULT_FALLBACK_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string | null): boolean {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function timingSafeTextEqual(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const digestB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function createAuthToken(payload: Omit<TokenPayload, 'exp'>, ttlSeconds = 60 * 60 * 24): string {
  const fullPayload: TokenPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAuthToken(token: string | undefined | null): TokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed.sub || !parsed.role || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function createEmptyProgress(): StudentProgress {
  return {
    xp: 0,
    level: 1,
    completedChapters: [],
    quizScores: {},
    examScores: {},
    badgesUnlocked: [],
    lastStudiedChapter: 1,
    evalScore: null,
    updatedAt: new Date().toISOString(),
  };
}

function createSeedStore(): StoreData {
  const now = new Date().toISOString();
  return {
    adminPasswordHash: null,
    students: [
      {
        id: 'stu_alya',
        name: 'Alya Putri Maharani',
        username: 'alya.6a',
        kelas: '6A',
        passwordHash: null,
        createdAt: now,
        progress: {
          xp: 480,
          level: 4,
          completedChapters: [1, 2, 3, 6, 14],
          quizScores: { 1: 100, 2: 90, 3: 85, 6: 100, 14: 95 },
          examScores: { eval: 92 },
          badgesUnlocked: ['b1', 'b2', 'b6', 'b7', 'b8', 'b19'],
          lastStudiedChapter: 15,
          evalScore: 92,
          updatedAt: now,
        },
      },
      {
        id: 'stu_bima',
        name: 'Bima Pratama Wijaya',
        username: 'bima.6b',
        kelas: '6B',
        passwordHash: null,
        createdAt: now,
        progress: {
          xp: 265,
          level: 2,
          completedChapters: [1, 2, 10],
          quizScores: { 1: 80, 2: 85, 10: 100 },
          examScores: {},
          badgesUnlocked: ['b1', 'b6', 'b8'],
          lastStudiedChapter: 11,
          evalScore: null,
          updatedAt: now,
        },
      },
      {
        id: 'stu_citra',
        name: 'Citra Lestari',
        username: 'citra.6a',
        kelas: '6A',
        passwordHash: null,
        createdAt: now,
        progress: {
          xp: 560,
          level: 4,
          completedChapters: [1, 2, 3, 4, 19, 21, 22],
          quizScores: { 1: 90, 2: 80, 3: 95, 4: 85, 19: 100, 21: 90, 22: 95 },
          examScores: { eval: 88 },
          badgesUnlocked: ['b1', 'b2', 'b5', 'b6', 'b7', 'b8', 'b9', 'b11', 'b12', 'b16', 'b19'],
          lastStudiedChapter: 23,
          evalScore: 88,
          updatedAt: now,
        },
      },
      {
        id: 'stu_dimas',
        name: 'Dimas Nugroho',
        username: 'dimas.6c',
        kelas: '6C',
        passwordHash: null,
        createdAt: now,
        progress: {
          xp: 80,
          level: 1,
          completedChapters: [1],
          quizScores: { 1: 80 },
          examScores: {},
          badgesUnlocked: ['b1'],
          lastStudiedChapter: 2,
          evalScore: null,
          updatedAt: now,
        },
      },
    ],
    questions: buildInitialQuestionBank(),
  };
}

function validateQuestionPayload(
  input: QuestionUpsertInput
): { ok: true; normalized: Omit<QuizQuestion, 'id' | 'isCustom'> } | { ok: false; error: string } {
  const { chapterId, type, indicator, cognitive, question, imageUrl, explanation } = input;

  if (!isExamTarget(chapterId) && (!Number.isInteger(chapterId) || chapterId < 1 || chapterId > 24)) {
    return { ok: false, error: 'Target bab tidak valid.' };
  }
  if (type !== 'pg' && type !== 'mcma' && type !== 'kategori') {
    return { ok: false, error: 'Jenis soal harus Pilihan Ganda, MCMA, atau Kategori.' };
  }
  if (!question || !question.trim()) {
    return { ok: false, error: 'Teks pertanyaan wajib diisi.' };
  }
  if (!indicator || !indicator.trim()) {
    return { ok: false, error: 'Indikator soal wajib diisi.' };
  }
  if (!explanation || !explanation.trim()) {
    return { ok: false, error: 'Pembahasan singkat wajib diisi.' };
  }

  let safeImageUrl: string | null = null;
  if (typeof imageUrl === 'string' && imageUrl.trim()) {
    const trimmedUrl = imageUrl.trim();
    if (!SAFE_UPLOAD_URL_RE.test(trimmedUrl)) {
      return { ok: false, error: 'URL gambar soal tidak valid.' };
    }
    safeImageUrl = trimmedUrl;
  }

  if (type === 'pg') {
    const options = Array.isArray(input.options) ? input.options.map((o) => String(o ?? '').trim()) : [];
    if (options.length < 2 || options.length > 6 || options.some((o) => !o)) {
      return { ok: false, error: 'Semua pilihan jawaban pada Pilihan Ganda wajib diisi.' };
    }
    const key = Number(input.key);
    if (!Number.isInteger(key) || key < 0 || key >= options.length) {
      return { ok: false, error: 'Kunci jawaban Pilihan Ganda tidak valid.' };
    }
    return {
      ok: true,
      normalized: {
        chapterId,
        type: 'pg',
        indicator: indicator.trim(),
        cognitive: cognitive?.trim() || 'C3 (Menerapkan)',
        question: question.trim(),
        imageUrl: safeImageUrl,
        options,
        key,
        explanation: explanation.trim(),
      },
    };
  }

  if (type === 'mcma') {
    const options = Array.isArray(input.options) ? input.options.map((o) => String(o ?? '').trim()) : [];
    if (options.length < 2 || options.length > 6 || options.some((o) => !o)) {
      return { ok: false, error: 'Semua pilihan jawaban pada soal MCMA wajib diisi.' };
    }
    const rawKeys = Array.isArray(input.keys) ? input.keys : [];
    const keys = Array.from(
      new Set(
        rawKeys
          .map(Number)
          .filter((k) => Number.isInteger(k) && k >= 0 && k < options.length)
      )
    ).sort((a, b) => a - b);

    if (keys.length < 1) {
      return { ok: false, error: 'Pilih minimal 1 kunci jawaban benar untuk soal MCMA.' };
    }
    return {
      ok: true,
      normalized: {
        chapterId,
        type: 'mcma',
        indicator: indicator.trim(),
        cognitive: cognitive?.trim() || 'C4 (Menganalisis)',
        question: question.trim(),
        imageUrl: safeImageUrl,
        options,
        keys,
        explanation: explanation.trim(),
      },
    };
  }

  // kategori
  const rawCats = Array.isArray(input.categories) ? input.categories : ['Benar', 'Salah'];
  const cat0 = String(rawCats[0] ?? '').trim();
  const cat1 = String(rawCats[1] ?? '').trim();
  if (!cat0 || !cat1) {
    return { ok: false, error: 'Kedua label kolom kategori wajib diisi.' };
  }

  const rawStatements = Array.isArray(input.statements) ? input.statements : [];
  if (rawStatements.length < 2 || rawStatements.length > 6) {
    return { ok: false, error: 'Soal Kategori harus memiliki 2 hingga 6 pernyataan.' };
  }
  const statements: KategoriStatement[] = [];
  for (const s of rawStatements) {
    const text = String(s?.text ?? '').trim();
    const answer = s?.answer === 1 ? 1 : s?.answer === 0 ? 0 : null;
    if (!text || answer === null) {
      return { ok: false, error: 'Setiap pernyataan pada soal Kategori wajib memiliki teks dan jawaban.' };
    }
    statements.push({ text, answer });
  }

  return {
    ok: true,
    normalized: {
      chapterId,
      type: 'kategori',
      indicator: indicator.trim(),
      cognitive: cognitive?.trim() || 'C4 (Menganalisis)',
      question: question.trim(),
      imageUrl: safeImageUrl,
      categories: [cat0, cat1],
      statements,
      explanation: explanation.trim(),
    },
  };
}

export class AppStore {
  private readonly filePath: string;
  private readonly uploadsDir: string;
  private data: StoreData;

  constructor(customFilePath?: string) {
    this.filePath = customFilePath
      ? path.resolve(customFilePath)
      : path.resolve(process.cwd(), 'data', 'store.json');
    this.uploadsDir = path.resolve(path.dirname(this.filePath), 'uploads');
    this.data = this.loadOrInit();
  }

  private loadOrInit(): StoreData {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      const seed = createSeedStore();
      fs.writeFileSync(this.filePath, JSON.stringify(seed, null, 2), 'utf8');
      return seed;
    }
    try {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw) as StoreData;
      let questions: QuizQuestion[];

      if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        questions = parsed.questions.map((q) => ({
          ...q,
          type: q.type ?? 'pg',
        }));
      } else {
        const seeded = buildInitialQuestionBank();
        const legacyCustom = Array.isArray(parsed.customQuestions)
          ? parsed.customQuestions.map((q) => ({ ...q, type: q.type ?? ('pg' as const), isCustom: true }))
          : [];
        questions = [...legacyCustom, ...seeded];
      }

      const normalized: StoreData = {
        adminPasswordHash: parsed.adminPasswordHash ?? null,
        students: Array.isArray(parsed.students) ? parsed.students : [],
        questions,
      };
      return normalized;
    } catch {
      const seed = createSeedStore();
      fs.writeFileSync(this.filePath, JSON.stringify(seed, null, 2), 'utf8');
      return seed;
    }
  }

  private persist(): void {
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf8');
  }

  getAuthStatus(): { adminConfigured: boolean; adminSource: 'env' | 'claimed' | 'unclaimed'; studentCount: number } {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      return {
        adminConfigured: true,
        adminSource: 'env',
        studentCount: this.data.students.length,
      };
    }
    if (this.data.adminPasswordHash) {
      return {
        adminConfigured: true,
        adminSource: 'claimed',
        studentCount: this.data.students.length,
      };
    }
    return {
      adminConfigured: false,
      adminSource: 'unclaimed',
      studentCount: this.data.students.length,
    };
  }

  claimAdminPassword(password: string): { ok: true } | { ok: false; status: number; error: string } {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode || this.data.adminPasswordHash) {
      return {
        ok: false,
        status: 409,
        error: 'Kata sandi admin sudah dikonfigurasi. Silakan gunakan menu Masuk Admin.',
      };
    }
    if (typeof password !== 'string' || password.trim().length < 6) {
      return {
        ok: false,
        status: 400,
        error: 'Kata sandi admin minimal 6 karakter.',
      };
    }
    this.data.adminPasswordHash = hashPassword(password.trim());
    this.persist();
    return { ok: true };
  }

  verifyAdminLogin(password: string): boolean {
    if (typeof password !== 'string' || !password.trim()) return false;
    const candidate = password.trim();
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      return timingSafeTextEqual(candidate, envPasscode);
    }
    return verifyPassword(candidate, this.data.adminPasswordHash);
  }

  registerStudent(input: {
    name: string;
    username: string;
    kelas: string;
    password: string;
  }): { ok: true; student: StudentSummary } | { ok: false; status: number; error: string } {
    const validation = validateStudentRegistration(input);
    if (!validation.valid) {
      return { ok: false, status: 400, error: validation.error };
    }
    const { name, username, kelas, password } = validation.normalized;
    const exists = this.data.students.some((s) => s.username.toLowerCase() === username);
    if (exists) {
      return { ok: false, status: 409, error: 'Username/NIS sudah terdaftar. Silakan gunakan yang lain atau masuk.' };
    }

    const newStudent: StoredStudent = {
      id: `stu_${crypto.randomUUID().slice(0, 8)}`,
      name,
      username,
      kelas,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
      progress: createEmptyProgress(),
    };

    this.data.students.push(newStudent);
    this.persist();
    return { ok: true, student: this.toSummary(newStudent) };
  }

  verifyStudentLogin(
    username: string,
    password: string
  ): { ok: true; student: StudentSummary } | { ok: false; status: number; error: string } {
    const normalized = typeof username === 'string' ? username.trim().toLowerCase() : '';
    if (!normalized || typeof password !== 'string' || !password) {
      return { ok: false, status: 400, error: 'Username dan kata sandi wajib diisi.' };
    }

    const student = this.data.students.find((s) => s.username.toLowerCase() === normalized);
    if (!student) {
      return { ok: false, status: 401, error: 'Username atau kata sandi kurang tepat.' };
    }

    if (!student.passwordHash) {
      return {
        ok: false,
        status: 403,
        error: 'Akun peserta didik ini belum memiliki kata sandi. Minta Admin mengatur sandi atau daftar akun baru.',
      };
    }

    if (!verifyPassword(password, student.passwordHash)) {
      return { ok: false, status: 401, error: 'Username atau kata sandi kurang tepat.' };
    }

    return { ok: true, student: this.toSummary(student) };
  }

  getStudentById(studentId: string): StudentSummary | null {
    const student = this.data.students.find((s) => s.id === studentId);
    return student ? this.toSummary(student) : null;
  }

  listStudents(): StudentSummary[] {
    return this.data.students.map((s) => this.toSummary(s));
  }

  updateStudentLastChapter(studentId: string, chapterId: number): StudentProgress | null {
    const student = this.data.students.find((s) => s.id === studentId);
    if (!student) return null;
    if (Number.isInteger(chapterId) && chapterId >= 1 && chapterId <= 24) {
      student.progress.lastStudiedChapter = chapterId;
      student.progress.updatedAt = new Date().toISOString();
      this.persist();
    }
    return student.progress;
  }

  recordStudentQuiz(studentId: string, chapterId: ChapterTarget, score: number): StudentProgress | null {
    const student = this.data.students.find((s) => s.id === studentId);
    if (!student) return null;
    const clampedScore = Math.max(0, Math.min(100, Math.round(score)));
    student.progress = applyQuizSubmission(student.progress, chapterId, clampedScore);
    this.persist();
    return student.progress;
  }

  resetStudentProgress(studentId: string): StudentProgress | null {
    const student = this.data.students.find((s) => s.id === studentId);
    if (!student) return null;
    student.progress = createEmptyProgress();
    this.persist();
    return student.progress;
  }

  adminResetStudentPassword(
    studentId: string,
    newPassword: string
  ): { ok: true } | { ok: false; status: number; error: string } {
    if (typeof newPassword !== 'string' || newPassword.length < 4 || newPassword.length > 64) {
      return { ok: false, status: 400, error: 'Kata sandi baru minimal 4 karakter.' };
    }
    const student = this.data.students.find((s) => s.id === studentId);
    if (!student) {
      return { ok: false, status: 404, error: 'Peserta didik tidak ditemukan.' };
    }
    student.passwordHash = hashPassword(newPassword);
    this.persist();
    return { ok: true };
  }

  adminDeleteStudent(studentId: string): boolean {
    const before = this.data.students.length;
    this.data.students = this.data.students.filter((s) => s.id !== studentId);
    if (this.data.students.length !== before) {
      this.persist();
      return true;
    }
    return false;
  }

  listQuestions(chapterId?: ChapterTarget): QuizQuestion[] {
    if (chapterId === undefined) {
      return this.data.questions;
    }
    return this.data.questions.filter((q) => q.chapterId === chapterId);
  }

  addQuestion(
    input: QuestionUpsertInput
  ): { ok: true; question: QuizQuestion } | { ok: false; error: string } {
    const validated = validateQuestionPayload(input);
    if (!validated.ok) {
      return { ok: false, error: validated.error };
    }

    const created: QuizQuestion = {
      id: `q_custom_${crypto.randomUUID().slice(0, 8)}`,
      ...validated.normalized,
      isCustom: true,
    };

    this.data.questions.unshift(created);
    this.persist();
    return { ok: true, question: created };
  }

  updateQuestion(
    questionId: string,
    input: QuestionUpsertInput
  ): { ok: true; question: QuizQuestion } | { ok: false; status: number; error: string } {
    const index = this.data.questions.findIndex((q) => q.id === questionId);
    if (index === -1) {
      return { ok: false, status: 404, error: 'Soal tidak ditemukan.' };
    }

    const validated = validateQuestionPayload(input);
    if (!validated.ok) {
      return { ok: false, status: 400, error: validated.error };
    }

    const existing = this.data.questions[index];
    const updated: QuizQuestion = {
      id: existing.id,
      ...validated.normalized,
      isCustom: existing.isCustom,
    };

    this.data.questions[index] = updated;
    this.persist();
    return { ok: true, question: updated };
  }

  deleteQuestion(questionId: string): boolean {
    const before = this.data.questions.length;
    this.data.questions = this.data.questions.filter((q) => q.id !== questionId);
    if (this.data.questions.length !== before) {
      this.persist();
      return true;
    }
    return false;
  }

  saveUploadedImage(dataUrl: string): { ok: true; imageUrl: string } | { ok: false; status: number; error: string } {
    if (typeof dataUrl !== 'string') {
      return { ok: false, status: 400, error: 'Data gambar tidak valid.' };
    }
    const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl.trim());
    if (!match) {
      return { ok: false, status: 400, error: 'Format gambar harus PNG, JPG, atau WEBP.' };
    }

    const rawExt = match[1].toLowerCase();
    const ext = rawExt === 'jpeg' ? 'jpg' : rawExt;
    const buffer = Buffer.from(match[2], 'base64');

    if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
      return { ok: false, status: 400, error: 'Ukuran gambar maksimal 2 MB.' };
    }

    const filename = `${crypto.randomUUID()}.${ext}`;
    const targetPath = path.resolve(this.uploadsDir, filename);
    if (!targetPath.startsWith(this.uploadsDir + path.sep)) {
      return { ok: false, status: 400, error: 'Lokasi penyimpanan gambar tidak valid.' };
    }

    fs.writeFileSync(targetPath, buffer);
    return { ok: true, imageUrl: `/api/uploads/${filename}` };
  }

  resolveUploadFilePath(filename: string): { filePath: string; contentType: string } | null {
    if (!SAFE_UPLOAD_FILENAME_RE.test(filename)) return null;
    const resolved = path.resolve(this.uploadsDir, filename);
    if (!resolved.startsWith(this.uploadsDir + path.sep)) return null;
    if (!fs.existsSync(resolved)) return null;

    const ext = path.extname(filename).toLowerCase();
    const contentType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    return { filePath: resolved, contentType };
  }

  private toSummary(student: StoredStudent): StudentSummary {
    return {
      id: student.id,
      name: student.name,
      username: student.username,
      kelas: student.kelas,
      hasPassword: Boolean(student.passwordHash),
      createdAt: student.createdAt,
      progress: student.progress,
    };
  }
}
