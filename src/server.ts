import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { AppStore, createAuthToken, verifyAuthToken, type TokenPayload } from './server/store';
import type { UserRole } from './src/types';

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
        },
        progress: student.progress,
      });
      return;
    }

    res.json({
      role: 'admin',
      user: {
        id: auth.sub,
        name: auth.name,
        username: auth.username,
      },
    });
  });

  app.post('/api/auth/student/register', (req, res) => {
    const { name, username, kelas, password } = req.body ?? {};
    const result = store.registerStudent({
      name: String(name ?? ''),
      username: String(username ?? ''),
      kelas: String(kelas ?? ''),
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
    });

    res.status(201).json({
      token,
      role: 'student',
      user: {
        id: result.student.id,
        name: result.student.name,
        username: result.student.username,
        kelas: result.student.kelas,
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
    });

    res.json({
      token,
      role: 'student',
      user: {
        id: result.student.id,
        name: result.student.name,
        username: result.student.username,
        kelas: result.student.kelas,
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
      role: 'admin',
      name: 'Administrator / Guru',
      username: 'admin',
    });

    res.status(201).json({
      token,
      role: 'admin',
      user: {
        id: 'admin_main',
        name: 'Administrator / Guru',
        username: 'admin',
      },
    });
  });

  app.post('/api/auth/admin/login', (req, res) => {
    const { password } = req.body ?? {};
    const valid = store.verifyAdminLogin(String(password ?? ''));
    if (!valid) {
      res.status(401).json({ error: 'Kata sandi admin kurang tepat.' });
      return;
    }

    const token = createAuthToken({
      sub: 'admin_main',
      role: 'admin',
      name: 'Administrator / Guru',
      username: 'admin',
    });

    res.json({
      token,
      role: 'admin',
      user: {
        id: 'admin_main',
        name: 'Administrator / Guru',
        username: 'admin',
      },
    });
  });

  // Student progress routes (scoped strictly to authenticated student)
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
    const rawChapterId = req.body?.chapterId;
    const chapterId = rawChapterId === 'eval' ? 'eval' : Number(rawChapterId);
    const score = Number(req.body?.score);

    if (chapterId !== 'eval' && (!Number.isInteger(chapterId) || chapterId < 1 || chapterId > 34)) {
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

  // Admin image upload route
  app.post('/api/admin/upload-image', requireAuth(['admin']), (req, res) => {
    const result = store.saveUploadedImage(String(req.body?.dataUrl ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ imageUrl: result.imageUrl });
  });

  // Question Bank CRUD routes
  app.get('/api/questions', (req, res) => {
    const rawChapterId = req.query.chapterId;
    if (rawChapterId === undefined || rawChapterId === '') {
      res.json({ questions: store.listQuestions() });
      return;
    }
    const chapterId = rawChapterId === 'eval' ? 'eval' : Number(rawChapterId);
    if (chapterId !== 'eval' && (!Number.isInteger(chapterId) || chapterId < 1 || chapterId > 34)) {
      res.status(400).json({ error: 'Filter bab tidak valid.' });
      return;
    }
    res.json({ questions: store.listQuestions(chapterId) });
  });

  app.post('/api/questions', requireAuth(['admin']), (req: AuthenticatedRequest, res: Response) => {
    const body = req.body ?? {};
    const chapterId = body.chapterId === 'eval' ? 'eval' : Number(body.chapterId);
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

  app.put('/api/questions/:id', requireAuth(['admin']), (req: AuthenticatedRequest, res: Response) => {
    const body = req.body ?? {};
    const chapterId = body.chapterId === 'eval' ? 'eval' : Number(body.chapterId);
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

  app.delete('/api/questions/:id', requireAuth(['admin']), (req: AuthenticatedRequest, res: Response) => {
    const deleted = store.deleteQuestion(String(req.params.id ?? ''));
    if (!deleted) {
      res.status(404).json({ error: 'Soal tidak ditemukan.' });
      return;
    }
    res.json({ ok: true });
  });

  // Admin student management routes
  app.get('/api/admin/students', requireAuth(['admin']), (_req, res) => {
    res.json({ students: store.listStudents() });
  });

  app.post('/api/admin/students', requireAuth(['admin']), (req, res) => {
    const { name, username, kelas, password } = req.body ?? {};
    const result = store.registerStudent({
      name: String(name ?? ''),
      username: String(username ?? ''),
      kelas: String(kelas ?? ''),
      password: String(password ?? ''),
    });
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ student: result.student });
  });

  app.patch('/api/admin/students/:id/password', requireAuth(['admin']), (req, res) => {
    const result = store.adminResetStudentPassword(String(req.params.id ?? ''), String(req.body?.password ?? ''));
    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ ok: true });
  });

  app.delete('/api/admin/students/:id', requireAuth(['admin']), (req, res) => {
    const deleted = store.adminDeleteStudent(String(req.params.id ?? ''));
    if (!deleted) {
      res.status(404).json({ error: 'Peserta didik tidak ditemukan.' });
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
