import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAccessStaffTab,
  collectSchoolChangeLogs,
  computeSchoolSummaries,
  getAllowedTabsForRole,
  getAvailableSchools,
  isSameSchool,
  normalizeStaffRole,
  resolveRestrictedTabFromLocation,
  scopeQuizResultsForSession,
  scopeStudentsForSession,
  validateSchoolName,
} from './multiSchool';
import type { AdminAccount, AuthSession, QuizResultRecord, StudentSummary } from '../types';

function makeStudent(overrides: Partial<StudentSummary> = {}): StudentSummary {
  return {
    id: 'stu_1',
    name: 'Alya Putri',
    username: 'alya.6a',
    kelas: '6A',
    schoolName: 'SDN 1 Sleman',
    hasPassword: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    progress: {
      xp: 200,
      level: 2,
      completedChapters: [1, 2],
      quizScores: { 1: 80, 2: 90 },
      examScores: {},
      badgesUnlocked: ['b1'],
      lastStudiedChapter: 3,
      evalScore: null,
      schoolName: 'SDN 1 Sleman',
      schoolHistory: [],
      updatedAt: '2026-01-02T00:00:00.000Z',
    },
    ...overrides,
  };
}

test('validateSchoolName and isSameSchool normalize spacing and case', () => {
  const valid = validateSchoolName('  SDN   1  Sleman ');
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.equal(valid.normalized, 'SDN 1 Sleman');
  }

  assert.equal(validateSchoolName('SD').valid, false);
  assert.equal(validateSchoolName('   ').valid, false);
  assert.equal(isSameSchool('SDN 1 Sleman', '  sdn 1   sleman '), true);
  assert.equal(isSameSchool('SDN 1 Sleman', 'SDN 2 Mlati'), false);
  assert.equal(isSameSchool('', ''), false);
});

test('normalizeStaffRole and RBAC tab/URL guards isolate Guru from Settings and Schools', () => {
  assert.equal(normalizeStaffRole('admin'), 'admin_master');
  assert.equal(normalizeStaffRole('superadmin'), 'admin_master');
  assert.equal(normalizeStaffRole('admin_master'), 'admin_master');
  assert.equal(normalizeStaffRole('guru'), 'guru');
  assert.equal(normalizeStaffRole('teacher'), 'guru');

  assert.deepEqual(getAllowedTabsForRole('guru'), ['overview', 'students', 'questions']);
  assert.deepEqual(getAllowedTabsForRole('admin_master'), [
    'overview',
    'schools',
    'students',
    'questions',
    'settings',
  ]);
  assert.equal(canAccessStaffTab('guru', 'settings'), false);
  assert.equal(canAccessStaffTab('guru', 'schools'), false);
  assert.equal(canAccessStaffTab('guru', 'students'), true);
  assert.equal(canAccessStaffTab('student', 'overview'), false);

  // Direct URL attempts by Guru must be blocked & redirected to overview
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '?tab=settings'), {
    tab: 'overview',
    deniedAttempt: true,
  });
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '?tab=schools'), {
    tab: 'overview',
    deniedAttempt: true,
  });
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '', '/pengaturan'), {
    tab: 'overview',
    deniedAttempt: true,
  });
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '', '/database'), {
    tab: 'overview',
    deniedAttempt: true,
  });
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '', '/', '#settings'), {
    tab: 'overview',
    deniedAttempt: true,
  });
  assert.deepEqual(resolveRestrictedTabFromLocation('guru', '?tab=students'), {
    tab: 'students',
    deniedAttempt: false,
  });

  // Admin Master retains access
  assert.deepEqual(resolveRestrictedTabFromLocation('admin_master', '?tab=settings'), {
    tab: 'settings',
    deniedAttempt: false,
  });
});

test('scopeStudentsForSession and scopeQuizResultsForSession isolate data by school', () => {
  const s1 = makeStudent({ id: 'stu_1', username: 'alya', schoolName: 'SDN 1 Sleman' });
  const s2 = makeStudent({ id: 'stu_2', username: 'citra', schoolName: 'SDN 2 Mlati' });
  const students = [s1, s2];

  const quizResults: QuizResultRecord[] = [
    {
      id: 'res_1',
      studentId: 'stu_1',
      studentName: 'Alya',
      username: 'alya',
      kelas: '6A',
      schoolName: '',
      chapterId: 1,
      chapterTitle: 'Bab 1',
      score: 90,
      correctCount: 9,
      wrongCount: 1,
      totalQuestions: 10,
      details: [],
      submittedAt: '2026-01-03T00:00:00.000Z',
    },
    {
      id: 'res_2',
      studentId: 'stu_2',
      studentName: 'Citra',
      username: 'citra',
      kelas: '6A',
      schoolName: '',
      chapterId: 1,
      chapterTitle: 'Bab 1',
      score: 75,
      correctCount: 8,
      wrongCount: 2,
      totalQuestions: 10,
      details: [],
      submittedAt: '2026-01-03T01:00:00.000Z',
    },
  ];

  const guruSession: AuthSession = {
    token: 'tok_guru',
    role: 'guru',
    user: {
      id: 'adm_g1',
      name: 'Ibu Guru',
      username: 'guru.sleman',
      schoolName: 'sdn 1 sleman',
    },
  };
  const masterSession: AuthSession = {
    token: 'tok_master',
    role: 'admin_master',
    user: { id: 'adm_m1', name: 'Admin Master', username: 'admin' },
  };

  const guruStudents = scopeStudentsForSession(students, guruSession);
  assert.equal(guruStudents.length, 1);
  assert.equal(guruStudents[0].id, 'stu_1');

  const guruResults = scopeQuizResultsForSession(quizResults, students, guruSession);
  assert.equal(guruResults.length, 1);
  assert.equal(guruResults[0].id, 'res_1');
  assert.equal(guruResults[0].schoolName, 'SDN 1 Sleman');

  assert.equal(scopeStudentsForSession(students, masterSession).length, 2);
  assert.equal(scopeQuizResultsForSession(quizResults, students, masterSession).length, 2);
});

test('computeSchoolSummaries, getAvailableSchools, and collectSchoolChangeLogs aggregate multi-school metrics', () => {
  const s1 = makeStudent({
    id: 'stu_1',
    schoolName: 'SDN 1 Sleman',
    progress: {
      ...makeStudent().progress,
      xp: 300,
      quizScores: { 1: 90 },
      schoolHistory: [
        {
          id: 'log_1',
          studentId: 'stu_1',
          studentName: 'Alya Putri',
          username: 'alya.6a',
          previousSchool: 'SDN 2 Mlati',
          newSchool: 'SDN 1 Sleman',
          changedAt: '2026-02-01T10:00:00.000Z',
          changedBy: 'student',
        },
      ],
    },
  });
  const s2 = makeStudent({
    id: 'stu_2',
    username: 'bima',
    schoolName: 'SDN 2 Mlati',
    progress: {
      ...makeStudent().progress,
      xp: 120,
      quizScores: { 1: 60 },
      schoolHistory: [],
    },
  });
  const s3 = makeStudent({
    id: 'stu_3',
    username: 'legacy',
    schoolName: '',
    progress: {
      ...makeStudent().progress,
      xp: 50,
      quizScores: {},
      schoolHistory: [],
    },
  });

  const admins: AdminAccount[] = [
    {
      id: 'adm_1',
      username: 'admin',
      name: 'Master',
      role: 'admin_master',
      schoolName: '',
      createdAt: '',
      lastLogin: '',
    },
    {
      id: 'adm_2',
      username: 'guru1',
      name: 'Guru Sleman',
      role: 'guru',
      schoolName: 'SDN 1 Sleman',
      createdAt: '',
      lastLogin: '',
    },
  ];

  const schools = getAvailableSchools([s1, s2, s3], admins);
  assert.deepEqual(schools, ['SDN 1 Sleman', 'SDN 2 Mlati']);

  const summaries = computeSchoolSummaries(
    [s1, s2, s3],
    admins,
    [
      {
        id: 'qr_1',
        studentId: 'stu_1',
        studentName: 'Alya Putri',
        username: 'alya.6a',
        kelas: '6A',
        schoolName: 'SDN 1 Sleman',
        chapterId: 1,
        chapterTitle: 'Bab 1',
        score: 90,
        correctCount: 9,
        wrongCount: 1,
        totalQuestions: 10,
        details: [],
        submittedAt: '2026-02-01T09:00:00.000Z',
      },
    ],
    75
  );

  const sleman = summaries.find((r) => r.schoolName === 'SDN 1 Sleman');
  assert.ok(sleman);
  assert.equal(sleman?.teacherCount, 1);
  assert.equal(sleman?.passRate, 100);
  assert.equal(sleman?.quizAttemptCount, 1);

  const mlati = summaries.find((r) => r.schoolName === 'SDN 2 Mlati');
  assert.ok(mlati);
  assert.equal(mlati?.passRate, 0);

  const unassigned = summaries.find((r) => r.isUnassigned);
  assert.ok(unassigned);

  const logs = collectSchoolChangeLogs([s1, s2, s3]);
  assert.equal(logs.length, 1);
  assert.equal(logs[0].previousSchool, 'SDN 2 Mlati');
  assert.equal(logs[0].newSchool, 'SDN 1 Sleman');
});
