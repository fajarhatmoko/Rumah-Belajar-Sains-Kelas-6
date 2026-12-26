import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { AppStore, createAuthToken, verifyAuthToken, type TokenPayload } from './server/store';
import type { ChapterTarget, UserRole } from './src/types';
import { normalizeChapterTarget } from './src/utils/gasHelpers';
import { formatSchoolName, isSameSchool } from './src/utils/multiSchool';

dotenv.config();

interface AuthenticatedRequest extends Request {
  auth?: TokenPayload;
}

const PORT = 3000;
const store = new AppStore();

function requireAuth(allowedRoles?: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    const payload = verifyAuthToken(token);
    if (!payload) {
      res.status(401).json({ error: 'Sesi tidak valid atau telah berakhir. Silakan masuk kembali.' });
      return;
    }
    if (allowedRoles && !allowedRoles.includes(payload.role)) {
      res.status(403).json({ error: 'Anda tidak memiliki izin untuk mengakses fitur ini.' });
      return;
    }
    req.auth = payload;
    next();
  };
}

function parseChapterTargetInput(raw: unknown): ChapterTarget | null {
  return normalizeChapterTarget(raw);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/status', (_req, res) => {
    res.json(store.getAuthStatus());
  });

  app.get('/api/auth/me', requireAuth(), (req: AuthenticatedRequest, res: Response) => {
    const auth = req.auth!;
    if (auth.role === 'student') {
      const student = store.getStudentById(auth.sub);
      if (!student) {
        res.status(404).json({ error: 'Akun peserta didik tidak ditemukan.' });
        return;
      }
      res.json({
        role: 'student',
        user: {
          id: student.id,
          name: student.name,
          username: student.username,
          kelas: student.kelas,
          schoolName: student.schoolName,
        },
        progress: student.progress,
      });
      return;
    }

    res.json({
      role: auth.role,
      user: {
        id: auth.sub,
        name: auth.name,
        username: auth.username,
        ...(auth.schoolName ? { schoolName: auth.schoolName } : {}),
        adminRole: auth.role,
      },
    });
  });

  app.post('/api/auth/student/register', (req, res) => {
    const { name, username, kelas, schoolName, password } = req.body ?? {};
    const result = store.registerStudent({
      name: String(name ?? ''),
      username: String(username ?? ''),
      kelas: String(kelas ?? ''),
      schoolName: String(schoolName ?? ''),
      password: String(password ?? ''),
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const token = createAuthToken({
      sub: result.student.id,
      role: 'student',
      name: result.student.name,
      username: result.student.username,
      kelas: result.student.kelas,
      schoolName: result.student.schoolName,
    });

    res.status(201).json({
      token,
      role: 'student',
      user: {
        id: result.student.id,
        name: result.student.name,
        username: result.student.username,
        kelas: result.student.kelas,
        schoolName: result.student.schoolName,
      },
      progress: result.student.progress,
    });
  });

  app.post('/api/auth/student/login', (req, res) => {
    const { username, password } = req.body ?? {};
    const result = store.verifyStudentLogin(String(username ?? ''), String(password ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const token = createAuthToken({
      sub: result.student.id,
      role: 'student',
      name: result.student.name,
      username: result.student.username,
      kelas: result.student.kelas,
      schoolName: result.student.schoolName,
    });

    res.json({
      token,
      role: 'student',
      user: {
        id: result.student.id,
        name: result.student.name,
        username: result.student.username,
        kelas: result.student.kelas,
        schoolName: result.student.schoolName,
      },
      progress: result.student.progress,
    });
  });

  app.post('/api/auth/admin/claim', (req, res) => {
    const { password } = req.body ?? {};
    const result = store.claimAdminPassword(String(password ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const token = createAuthToken({
      sub: 'admin_main',
      role: 'admin_master',
      name: 'Admin Master',
      username: 'admin',
    });

    res.status(201).json({
      token,
      role: 'admin_master',
      user: {
        id: 'admin_main',
        name: 'Admin Master',
        username: 'admin',
        adminRole: 'admin_master',
      },
    });
  });

  app.post('/api/auth/admin/login', (req, res) => {
    const { username, password } = req.body ?? {};
    const result = store.verifyAdminLogin(
      String(password ?? ''),
      String(username ?? 'admin')
    );
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const token = createAuthToken({
      sub: result.account.id,
      role: 'admin_master',
      name: result.account.name,
      username: result.account.username,
    });

    res.json({
      token,
      role: 'admin_master',
      user: {
        id: result.account.id,
        name: result.account.name,
        username: result.account.username,
        adminRole: 'admin_master',
      },
    });
  });

  app.post('/api/auth/teacher/login', (req, res) => {
    const { username, password } = req.body ?? {};
    const result = store.verifyTeacherLogin(String(username ?? ''), String(password ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    const token = createAuthToken({
      sub: result.account.id,
      role: 'guru',
      name: result.account.name,
      username: result.account.username,
      schoolName: result.account.schoolName,
    });

    res.json({
      token,
      role: 'guru',
      user: {
        id: result.account.id,
        name: result.account.name,
        username: result.account.username,
        schoolName: result.account.schoolName,
        adminRole: 'guru',
      },
    });
  });

  // Student progress & profile routes (scoped strictly to authenticated student)
  app.patch('/api/student/school', requireAuth(['student']), (req: AuthenticatedRequest, res: Response) => {
    const result = store.updateStudentSchool(
      req.auth!.sub,
      String(req.body?.schoolName ?? ''),
      'student'
    );
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({
      schoolName: result.student.schoolName,
      progress: result.student.progress,
      log: result.log,
    });
  });

  app.post('/api/student/chapter', requireAuth(['student']), (req: AuthenticatedRequest, res: Response) => {
    const chapterId = Number(req.body?.chapterId);
    const progress = store.updateStudentLastChapter(req.auth!.sub, chapterId);
    if (!progress) {
      res.status(404).json({ error: 'Peserta didik tidak ditemukan.' });
      return;
    }
    res.json({ progress });
  });

  app.post('/api/student/quiz', requireAuth(['student']), (req: AuthenticatedRequest, res: Response) => {
    const chapterId = parseChapterTargetInput(req.body?.chapterId);
    const score = Number(req.body?.score);

    if (chapterId === null) {
      res.status(400).json({ error: 'Bab kuis tidak valid.' });
      return;
    }
    if (!Number.isFinite(score) || score < 0 || score > 100) {
      res.status(400).json({ error: 'Skor tidak valid.' });
      return;
    }

    const progress = store.recordStudentQuiz(req.auth!.sub, chapterId, score);
    if (!progress) {
      res.status(404).json({ error: 'Peserta didik tidak ditemukan.' });
      return;
    }
    res.json({ progress });
  });

  app.post('/api/student/reset', requireAuth(['student']), (req: AuthenticatedRequest, res: Response) => {
    const progress = store.resetStudentProgress(req.auth!.sub);
    if (!progress) {
      res.status(404).json({ error: 'Peserta didik tidak ditemukan.' });
      return;
    }
    res.json({ progress });
  });

  // Serve uploaded question images safely
  app.get('/api/uploads/:filename', (req, res) => {
    const resolved = store.resolveUploadFilePath(String(req.params.filename ?? ''));
    if (!resolved) {
      res.status(404).json({ error: 'Gambar tidak ditemukan.' });
      return;
    }
    res.setHeader('Content-Type', resolved.contentType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(resolved.filePath);
  });

  // Staff image upload route (Admin Master & Guru)
  app.post('/api/admin/upload-image', requireAuth(['admin_master', 'guru']), (req, res) => {
    const result = store.saveUploadedImage(String(req.body?.dataUrl ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ imageUrl: result.imageUrl });
  });

  // Question Bank CRUD routes (Admin Master & Guru)
  app.get('/api/questions', (req, res) => {
    const rawChapterId = req.query.chapterId;
    if (rawChapterId === undefined || rawChapterId === '') {
      res.json({ questions: store.listQuestions() });
      return;
    }
    const chapterId = parseChapterTargetInput(rawChapterId);
    if (chapterId === null) {
      res.status(400).json({ error: 'Filter bab tidak valid.' });
      return;
    }
    res.json({ questions: store.listQuestions(chapterId) });
  });

  app.post('/api/questions', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const body = req.body ?? {};
    const chapterId = parseChapterTargetInput(body.chapterId);
    if (chapterId === null) {
      res.status(400).json({ error: 'Target bab tidak valid.' });
      return;
    }
    const result = store.addQuestion({
      chapterId,
      type: body.type ?? 'pg',
      indicator: String(body.indicator ?? ''),
      cognitive: String(body.cognitive ?? 'C3 (Menerapkan)'),
      question: String(body.question ?? ''),
      imageUrl: typeof body.imageUrl === 'string' ? body.imageUrl : null,
      options: Array.isArray(body.options) ? body.options.map(String) : undefined,
      key: body.key !== undefined ? Number(body.key) : undefined,
      keys: Array.isArray(body.keys) ? body.keys.map(Number) : undefined,
      categories: Array.isArray(body.categories) ? [String(body.categories[0] ?? ''), String(body.categories[1] ?? '')] : undefined,
      statements: Array.isArray(body.statements) ? body.statements : undefined,
      explanation: String(body.explanation ?? ''),
    });

    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ question: result.question });
  });

  app.put('/api/questions/:id', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const body = req.body ?? {};
    const chapterId = parseChapterTargetInput(body.chapterId);
    if (chapterId === null) {
      res.status(400).json({ error: 'Target bab tidak valid.' });
      return;
    }
    const result = store.updateQuestion(String(req.params.id ?? ''), {
      chapterId,
      type: body.type ?? 'pg',
      indicator: String(body.indicator ?? ''),
      cognitive: String(body.cognitive ?? 'C3 (Menerapkan)'),
      question: String(body.question ?? ''),
      imageUrl: typeof body.imageUrl === 'string' ? body.imageUrl : null,
      options: Array.isArray(body.options) ? body.options.map(String) : undefined,
      key: body.key !== undefined ? Number(body.key) : undefined,
      keys: Array.isArray(body.keys) ? body.keys.map(Number) : undefined,
      categories: Array.isArray(body.categories) ? [String(body.categories[0] ?? ''), String(body.categories[1] ?? '')] : undefined,
      statements: Array.isArray(body.statements) ? body.statements : undefined,
      explanation: String(body.explanation ?? ''),
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ question: result.question });
  });

  app.delete('/api/questions/:id', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const deleted = store.deleteQuestion(String(req.params.id ?? ''));
    if (!deleted) {
      res.status(404).json({ error: 'Soal tidak ditemukan.' });
      return;
    }
    res.json({ ok: true });
  });

  // Master-Admin-Only System, Settings, Database & Staff Account Management routes
  app.get('/api/admin/settings', requireAuth(['admin_master']), (_req, res) => {
    res.json({ settings: store.getSettings() });
  });

  app.put('/api/admin/settings', requireAuth(['admin_master']), (req, res) => {
    const settings = store.updateSettings(req.body ?? {});
    res.json({ settings });
  });

  app.get('/api/admin/accounts', requireAuth(['admin_master']), (_req, res) => {
    res.json({ accounts: store.listStaffAccounts() });
  });

  app.post('/api/admin/accounts', requireAuth(['admin_master']), (req, res) => {
    const result = store.upsertStaffAccount(req.body ?? {});
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ account: result.account });
  });

  app.delete('/api/admin/accounts/:id', requireAuth(['admin_master']), (req, res) => {
    const deleted = store.deleteStaffAccount(String(req.params.id ?? ''));
    if (!deleted) {
      res.status(404).json({ error: 'Akun staf tidak ditemukan.' });
      return;
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/school-logs', requireAuth(['admin_master']), (_req, res) => {
    res.json({ logs: store.listSchoolChangeLogs() });
  });

  app.get('/api/admin/system-status', requireAuth(['admin_master']), (_req, res) => {
    res.json({ status: store.getAuthStatus(), settings: store.getSettings() });
  });

  // School-scoped student management routes (Admin Master sees all; Guru scoped strictly to own school)
  app.get('/api/admin/students', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const auth = req.auth!;
    const students =
      auth.role === 'guru' ? store.listStudents(auth.schoolName ?? '') : store.listStudents();
    res.json({ students });
  });

  app.post('/api/admin/students', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const auth = req.auth!;
    const { name, username, kelas, schoolName, password } = req.body ?? {};
    const targetSchool =
      auth.role === 'guru' ? formatSchoolName(auth.schoolName) : String(schoolName ?? '');

    if (
      auth.role === 'guru' &&
      schoolName &&
      !isSameSchool(String(schoolName), targetSchool)
    ) {
      res.status(403).json({ error: 'Guru hanya dapat menambahkan siswa di sekolahnya sendiri.' });
      return;
    }

    const result = store.registerStudent({
      name: String(name ?? ''),
      username: String(username ?? ''),
      kelas: String(kelas ?? ''),
      schoolName: targetSchool,
      password: String(password ?? ''),
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ student: result.student });
  });

  app.patch('/api/admin/students/:id/password', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const auth = req.auth!;
    const actorSchool = auth.role === 'guru' ? auth.schoolName ?? '' : undefined;
    const result = store.adminResetStudentPassword(
      String(req.params.id ?? ''),
      String(req.body?.password ?? ''),
      actorSchool
    );
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/students/:id', requireAuth(['admin_master', 'guru']), (req: AuthenticatedRequest, res: Response) => {
    const auth = req.auth!;
    const actorSchool = auth.role === 'guru' ? auth.schoolName ?? '' : undefined;
    const result = store.adminDeleteStudent(String(req.params.id ?? ''), actorSchool);
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build belum tersedia.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Rumah Belajar Sains server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
