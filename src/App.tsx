import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginPortal } from './components/LoginPortal';
import { StudentWorkspace } from './components/StudentWorkspace';
import { TopBar } from './components/TopBar';
import { buildInitialQuestionBank } from './data/curriculum';
import { api, readCachedGasData } from './services/api';
import type {
  AuthSession,
  AuthStatusResponse,
  GasAllData,
  StudentProgress,
} from './types';
import { createEmptyProgress, DEFAULT_APP_SETTINGS } from './utils/gasHelpers';
import { collectSchoolChangeLogs, getAvailableSchools } from './utils/multiSchool';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function createGuestSession(): AuthSession {
  return {
    token: '',
    role: 'student',
    isGuestPreview: true,
    user: {
      id: 'guest_preview',
      name: 'Siswa Pratinjau',
      username: 'tamu',
      kelas: '6',
      schoolName: 'SDN Pratinjau',
    },
    progress: createEmptyProgress('SDN Pratinjau'),
  };
}

function createInitialDbState(): GasAllData {
  const cached = readCachedGasData();
  if (cached) return cached;
  return {
    admins: [],
    students: [],
    quizResults: [],
    questions: buildInitialQuestionBank(),
    settings: { ...DEFAULT_APP_SETTINGS },
    schoolChangeLogs: [],
    syncedAt: '',
  };
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [session, setSession] = useState<AuthSession | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return createGuestSession();
      }
    }
    return null;
  });

  const [dbData, setDbData] = useState<GasAllData>(createInitialDbState);
  const [connected, setConnected] = useState(false);
  const [syncing, setSyncing] = useState(true);
  const [loadingInit, setLoadingInit] = useState(() => !readCachedGasData());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  const syncFromCache = useCallback(() => {
    const cached = readCachedGasData();
    if (cached) {
      setDbData(cached);
    }
  }, []);

  const refreshData = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await api.getAllData();
      setDbData(res.data);
      setConnected(!res.fromCache);
    } catch {
      setConnected(false);
    } finally {
      setSyncing(false);
      setLoadingInit(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const existingSchools = useMemo(
    () => getAvailableSchools(dbData.students, dbData.admins),
    [dbData.students, dbData.admins]
  );

  const schoolChangeLogs = useMemo(
    () => collectSchoolChangeLogs(dbData.students, dbData.schoolChangeLogs ?? []),
    [dbData.students, dbData.schoolChangeLogs]
  );

  const authStatus: AuthStatusResponse = {
    connected,
    source: connected ? 'gas' : 'cache',
    studentCount: dbData.students.length,
    adminCount: dbData.admins.length,
    schoolCount: existingSchools.length,
    lastSyncedAt: dbData.syncedAt || null,
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUpdateProgress = (nextProgress: StudentProgress) => {
    setSession((prev) => (prev ? { ...prev, progress: nextProgress } : prev));
  };

  const handleUpdateSessionSchool = (schoolName: string, nextProgress: StudentProgress) => {
    setSession((prev) =>
      prev
        ? {
            ...prev,
            user: { ...prev.user, schoolName },
            progress: nextProgress,
          }
        : prev
    );
  };

  const handleLogout = () => {
    setSession(null);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', '/');
    }
    refreshData();
  };

  if (session?.role === 'admin_master' || session?.role === 'guru') {
    return (
      <AdminDashboard
        session={session}
        admins={dbData.admins}
        students={dbData.students}
        quizResults={dbData.quizResults}
        questions={dbData.questions}
        settings={dbData.settings}
        schoolChangeLogs={schoolChangeLogs}
        connected={connected}
        lastSyncedAt={dbData.syncedAt || null}
        syncing={syncing}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onRefreshData={refreshData}
        onSyncFromCache={syncFromCache}
        onLogout={handleLogout}
      />
    );
  }

  if (session?.role === 'student') {
    return (
      <StudentWorkspace
        session={session}
        bankQuestions={dbData.questions}
        existingSchools={existingSchools}
        passingScore={dbData.settings.passingScore}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onUpdateProgress={handleUpdateProgress}
        onUpdateSessionSchool={handleUpdateSessionSchool}
        onSyncCacheData={syncFromCache}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <TopBar theme={theme} onToggleTheme={handleToggleTheme} />
      {loadingInit ? (
        <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-12">
          <div className="h-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
        </main>
      ) : (
        <LoginPortal
          authStatus={authStatus}
          schoolName={dbData.settings.schoolName}
          existingSchools={existingSchools}
          allowStudentRegistration={dbData.settings.allowStudentRegistration}
          onAuthenticated={(nextSession) => setSession(nextSession)}
          onRefreshData={refreshData}
        />
      )}
    </div>
  );
}
