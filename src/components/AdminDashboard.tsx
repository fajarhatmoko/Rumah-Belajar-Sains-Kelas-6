import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Database,
  Download,
  Eye,
  FileSpreadsheet,
  History,
  ImageOff,
  KeyRound,
  LayoutDashboard,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  Trash2,
  Upload,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { masterChapters } from '../data/curriculum';
import { EXAM_PACKAGES, getExamPackageMeta } from '../data/examPackages';
import {
  api,
  getGasUrl,
  hasGasUrlOverride,
  resetGasUrlOverride,
  setGasUrlOverride,
} from '../services/api';
import type {
  AdminAccount,
  AppSettings,
  AuthSession,
  ChapterTarget,
  QuestionType,
  QuizQuestion,
  QuizResultRecord,
  SchoolChangeLog,
  StudentSummary,
} from '../types';
import { parseStudentImportText } from '../utils/gasHelpers';
import {
  computeStudentStats,
  getBestExamScore,
  getCompletedExamCount,
  getEffectiveExamScores,
  isExamTarget,
} from '../utils/learningLogic';
import {
  canAccessStaffTab,
  computeSchoolSummaries,
  formatSchoolName,
  getAvailableSchools,
  getStaffRoleLabel,
  isSameSchool,
  normalizeStaffRole,
  resolveRestrictedTabFromLocation,
  scopeQuizResultsForSession,
  scopeStudentsForSession,
  type StaffDashboardTab,
} from '../utils/multiSchool';
import { AdminAnalyticsCharts } from './AdminAnalyticsCharts';
import { QuestionEditorModal } from './QuestionEditorModal';
import { TopBar, type NavItem } from './TopBar';

interface AdminDashboardProps {
  session: AuthSession;
  admins: AdminAccount[];
  students: StudentSummary[];
  quizResults: QuizResultRecord[];
  questions: QuizQuestion[];
  settings: AppSettings;
  schoolChangeLogs: SchoolChangeLog[];
  connected: boolean;
  lastSyncedAt: string | null;
  syncing: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onRefreshData: () => Promise<void>;
  onSyncFromCache: () => void;
  onLogout: () => void;
}

const ADMIN_MASTER_NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Ringkasan' },
  { id: 'schools', label: 'Sekolah' },
  { id: 'students', label: 'Peserta Didik' },
  { id: 'questions', label: 'Soal per Bab' },
  { id: 'settings', label: 'Pengaturan & Database' },
];

const TEACHER_NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Ringkasan' },
  { id: 'students', label: 'Peserta Didik' },
  { id: 'questions', label: 'Soal per Bab' },
];

function getQuestionTypeLabel(type: QuestionType): string {
  if (type === 'mcma') return 'MCMA';
  if (type === 'kategori') return 'Kategori';
  return 'Pilihan Ganda';
}

function QuestionPreviewImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 inline-flex items-center gap-2 text-xs text-slate-500">
        <ImageOff className="w-4 h-4" />
        <span>Gambar tidak dapat dimuat ({alt}).</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="max-h-48 w-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-700 object-contain bg-white"
    />
  );
}

export function AdminDashboard({
  session,
  admins,
  students,
  quizResults,
  questions,
  settings,
  schoolChangeLogs,
  connected,
  lastSyncedAt,
  syncing,
  theme,
  onToggleTheme,
  onRefreshData,
  onSyncFromCache,
  onLogout,
}: AdminDashboardProps) {
  const isMasterAdmin = session.role === 'admin_master';
  const isTeacher = session.role === 'guru';
  const teacherSchool = formatSchoolName(session.user.schoolName);

  const navItems = isMasterAdmin ? ADMIN_MASTER_NAV_ITEMS : TEACHER_NAV_ITEMS;

  const [initialLocationCheck] = useState(() => {
    if (typeof window === 'undefined') {
      return { tab: 'overview' as StaffDashboardTab, deniedAttempt: false };
    }
    return resolveRestrictedTabFromLocation(
      session.role,
      window.location.search,
      window.location.pathname,
      window.location.hash
    );
  });

  const [activeTab, setActiveTab] = useState<StaffDashboardTab>(initialLocationCheck.tab);
  const [error, setError] = useState<string | null>(() =>
    initialLocationCheck.deniedAttempt
      ? 'Akses ditolak. Menu Pengaturan, Database, dan Data Lintas Sekolah hanya dapat diakses oleh Admin Master.'
      : null
  );
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Enforce URL guard on mount & browser back/forward navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (initialLocationCheck.deniedAttempt) {
      window.history.replaceState(null, '', '/?tab=overview');
    }

    const handlePopState = () => {
      const check = resolveRestrictedTabFromLocation(
        session.role,
        window.location.search,
        window.location.pathname,
        window.location.hash
      );
      setActiveTab(check.tab);
      if (check.deniedAttempt) {
        setError(
          'Akses ditolak. Menu Pengaturan, Database, dan Data Lintas Sekolah hanya dapat diakses oleh Admin Master.'
        );
        window.history.replaceState(null, '', '/?tab=overview');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, [session.role, initialLocationCheck.deniedAttempt]);

  const handleSelectTab = (nextTab: StaffDashboardTab) => {
    if (!canAccessStaffTab(session.role, nextTab)) {
      setError(
        'Akses ditolak. Menu Pengaturan, Database, dan Data Lintas Sekolah hanya dapat diakses oleh Admin Master.'
      );
      setActiveTab('overview');
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', '/?tab=overview');
      }
      return;
    }

    setError(null);
    setActiveTab(nextTab);
    if (nextTab === 'settings') {
      setSettingsForm({ ...settings });
    }
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/?tab=${nextTab}`);
    }
  };

  // School-scoped students & quiz results (Admin Master sees all; Guru sees ONLY own school)
  const scopedStudents = useMemo(
    () => scopeStudentsForSession(students, session),
    [students, session]
  );
  const scopedQuizResults = useMemo(
    () => scopeQuizResultsForSession(quizResults, students, session),
    [quizResults, students, session]
  );

  const availableSchools = useMemo(
    () => getAvailableSchools(students, admins),
    [students, admins]
  );

  const schoolSummaries = useMemo(
    () =>
      isMasterAdmin
        ? computeSchoolSummaries(
            students,
            admins,
            quizResults,
            settings.passingScore,
            masterChapters.length
          )
        : [],
    [isMasterAdmin, students, admins, quizResults, settings.passingScore]
  );

  // Student filters & modals
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [schoolFilter, setSchoolFilter] = useState<string>('all');
  const [detailStudent, setDetailStudent] = useState<StudentSummary | null>(null);
  const [resetPwdStudent, setResetPwdStudent] = useState<StudentSummary | null>(null);
  const [newStudentPwd, setNewStudentPwd] = useState('');
  const [studentModalState, setStudentModalState] = useState<{
    open: boolean;
    editing: StudentSummary | null;
  }>({ open: false, editing: null });
  const [studentForm, setStudentForm] = useState({
    name: '',
    kelas: '6A',
    schoolName: teacherSchool,
    username: '',
    password: '',
  });
  const [confirmDeleteStudentId, setConfirmDeleteStudentId] = useState<string | null>(null);

  // Bulk student import state
  const [showImportModal, setShowImportModal] = useState(false);
  const [importRawText, setImportRawText] = useState('');
  const [importDefaultSchool, setImportDefaultSchool] = useState(teacherSchool);

  // Chapter-based Question Bank state
  const [selectedChapterTarget, setSelectedChapterTarget] = useState<ChapterTarget>(1);
  const [chapterSearch, setChapterSearch] = useState('');
  const [questionTypeFilter, setQuestionTypeFilter] = useState<'all' | QuestionType>('all');
  const [editorState, setEditorState] = useState<{
    open: boolean;
    question: QuizQuestion | null;
  }>({ open: false, question: null });
  const [confirmDeleteQuestionId, setConfirmDeleteQuestionId] = useState<string | null>(null);

  // Settings & Connection state (Master Admin ONLY)
  const [gasUrlInput, setGasUrlInput] = useState(() => getGasUrl());
  const [isUrlOverridden, setIsUrlOverridden] = useState(() => hasGasUrlOverride());
  const [pingLoading, setPingLoading] = useState(false);
  const [pingResult, setPingResult] = useState<string | null>(null);
  const [settingsForm, setSettingsForm] = useState<AppSettings>(() => ({ ...settings }));

  // Staff Account CRUD state (Master Admin ONLY)
  const [adminModalState, setAdminModalState] = useState<{
    open: boolean;
    editing: AdminAccount | null;
  }>({ open: false, editing: null });
  const [adminForm, setAdminForm] = useState({
    name: '',
    username: '',
    role: 'guru',
    schoolName: '',
    password: '',
  });
  const [confirmDeleteAdminId, setConfirmDeleteAdminId] = useState<string | null>(null);

  const classMetrics = useMemo(() => {
    const totalStudents = scopedStudents.length;
    if (totalStudents === 0) {
      return { totalStudents: 0, avgClassScore: 0, totalChaptersDone: 0, evalCompletedCount: 0 };
    }

    let sumAvg = 0;
    let countedWithScores = 0;
    let totalChaptersDone = 0;
    let evalCompletedCount = 0;

    scopedStudents.forEach((stu) => {
      const st = computeStudentStats(stu.progress, masterChapters.length);
      totalChaptersDone += st.doneCount;
      if (Object.keys(stu.progress.quizScores).length > 0) {
        sumAvg += st.avgScore;
        countedWithScores += 1;
      }
      if (stu.progress.evalScore !== null || getCompletedExamCount(stu.progress) > 0) {
        evalCompletedCount += 1;
      }
    });

    return {
      totalStudents,
      avgClassScore: countedWithScores > 0 ? Math.round(sumAvg / countedWithScores) : 0,
      totalChaptersDone,
      evalCompletedCount,
    };
  }, [scopedStudents]);

  const hasUnassignedStudents = useMemo(
    () => isMasterAdmin && scopedStudents.some((s) => !formatSchoolName(s.schoolName)),
    [isMasterAdmin, scopedStudents]
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopedStudents.filter((s) => {
      if (classFilter !== 'all' && s.kelas !== classFilter) return false;
      if (isMasterAdmin && schoolFilter !== 'all') {
        if (schoolFilter === '__unassigned__') {
          if (formatSchoolName(s.schoolName)) return false;
        } else if (!isSameSchool(s.schoolName, schoolFilter)) {
          return false;
        }
      }
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        s.kelas.toLowerCase().includes(q) ||
        s.schoolName.toLowerCase().includes(q)
      );
    });
  }, [scopedStudents, searchQuery, classFilter, isMasterAdmin, schoolFilter]);

  const parsedImport = useMemo(
    () =>
      parseStudentImportText(
        importRawText,
        isTeacher ? teacherSchool : importDefaultSchool
      ),
    [importRawText, isTeacher, teacherSchool, importDefaultSchool]
  );

  const questionCountsByTarget = useMemo(() => {
    const map = new Map<string, number>();
    questions.forEach((q) => {
      const key = String(q.chapterId);
      map.set(key, (map.get(key) ?? 0) + 1);
    });
    return map;
  }, [questions]);

  const filteredChapterMenu = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    const items: Array<{ id: ChapterTarget; label: string }> = [
      ...EXAM_PACKAGES.map((pkg) => ({
        id: pkg.id as ChapterTarget,
        label: pkg.title,
      })),
      ...masterChapters.map((ch) => ({
        id: ch.id as ChapterTarget,
        label: `Bab ${ch.id}. ${ch.title}`,
      })),
    ];
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [chapterSearch]);

  const selectedChapterTitle = useMemo(() => {
    if (isExamTarget(selectedChapterTarget)) {
      return getExamPackageMeta(selectedChapterTarget).title;
    }
    const found = masterChapters.find((c) => c.id === selectedChapterTarget);
    return found ? `Bab ${found.id}: ${found.title}` : 'Daftar Soal';
  }, [selectedChapterTarget]);

  const chapterQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (q.chapterId !== selectedChapterTarget) return false;
      if (questionTypeFilter !== 'all' && q.type !== questionTypeFilter) return false;
      return true;
    });
  }, [questions, selectedChapterTarget, questionTypeFilter]);

  const openAddStudentModal = () => {
    setStudentForm({
      name: '',
      kelas: '6A',
      schoolName: isTeacher ? teacherSchool : schoolFilter !== 'all' && schoolFilter !== '__unassigned__' ? schoolFilter : '',
      username: '',
      password: '',
    });
    setStudentModalState({ open: true, editing: null });
  };

  const openEditStudentModal = (stu: StudentSummary) => {
    setStudentForm({
      name: stu.name,
      kelas: stu.kelas,
      schoolName: isTeacher ? teacherSchool : stu.schoolName,
      username: stu.username,
      password: '',
    });
    setStudentModalState({ open: true, editing: stu });
  };

  const handleSaveStudent = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const editing = studentModalState.editing;
      await api.upsertStudent(
        {
          id: editing?.id,
          name: studentForm.name,
          username: studentForm.username,
          kelas: studentForm.kelas,
          schoolName: isTeacher ? teacherSchool : studentForm.schoolName,
          password: studentForm.password.trim() || undefined,
          progress: editing?.progress,
        },
        session
      );
      setStudentModalState({ open: false, editing: null });
      setActionMsg(
        editing
          ? `Data peserta didik ${studentForm.name} berhasil diperbarui.`
          : 'Akun peserta didik baru berhasil ditambahkan.'
      );
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan data peserta didik.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetStudentPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!resetPwdStudent) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.upsertStudent(
        {
          id: resetPwdStudent.id,
          name: resetPwdStudent.name,
          username: resetPwdStudent.username,
          kelas: resetPwdStudent.kelas,
          schoolName: resetPwdStudent.schoolName || teacherSchool,
          password: newStudentPwd.trim(),
          progress: resetPwdStudent.progress,
        },
        session
      );
      setActionMsg(`Kata sandi untuk ${resetPwdStudent.name} berhasil diperbarui.`);
      setResetPwdStudent(null);
      setNewStudentPwd('');
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengatur ulang kata sandi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteStudent = async (studentId: string) => {
    setSubmitting(true);
    setError(null);
    try {
      await api.deleteStudent(studentId, session);
      setConfirmDeleteStudentId(null);
      setActionMsg('Data peserta didik berhasil dihapus.');
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus peserta didik.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleImportFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImportRawText(String(reader.result ?? ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadCsvTemplate = () => {
    const defaultSch = isTeacher ? teacherSchool : 'SDN 1 Sleman';
    const sample = [
      'Nama Lengkap,Username/NIS,Kelas,Nama Sekolah,Kata Sandi',
      `Rafi Ahmad,rafi.6a,6A,${defaultSch},1234`,
      `Siti Nurhaliza,siti.6b,6B,${defaultSch},1234`,
    ].join('\n');
    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'template_impor_siswa.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmitBulkImport = async () => {
    if (parsedImport.rows.length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.bulkUpsertStudents(parsedImport.rows, session);
      setShowImportModal(false);
      setImportRawText('');
      setActionMsg(`${res.count} akun peserta didik berhasil diimpor.`);
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengimpor data peserta didik.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteQuestion = async (questionId: string) => {
    setError(null);
    try {
      await api.deleteQuestion(questionId, settings, session);
      setConfirmDeleteQuestionId(null);
      setActionMsg('Soal berhasil dihapus dari bab.');
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus soal.');
    }
  };

  const handleTestConnection = async () => {
    if (!isMasterAdmin) return;
    setPingLoading(true);
    setError(null);
    setPingResult(null);
    try {
      const res = await api.ping(session);
      setPingResult(`${res.message} (${new Date(res.timestamp).toLocaleTimeString('id-ID')})`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menguji koneksi database.');
    } finally {
      setPingLoading(false);
    }
  };

  const handleSaveGasUrl = (e: FormEvent) => {
    e.preventDefault();
    if (!isMasterAdmin) return;
    setError(null);
    setPingResult(null);
    try {
      const saved = setGasUrlOverride(gasUrlInput, session);
      setGasUrlInput(saved);
      setIsUrlOverridden(true);
      setActionMsg('URL endpoint database berhasil disimpan di browser ini.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'URL tidak valid.');
    }
  };

  const handleResetGasUrl = () => {
    if (!isMasterAdmin) return;
    const def = resetGasUrlOverride(session);
    setGasUrlInput(def);
    setIsUrlOverridden(false);
    setPingResult(null);
    setActionMsg('URL endpoint dikembalikan ke pengaturan default.');
  };

  const handleSaveAppSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!isMasterAdmin) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.saveSettings(settingsForm, session);
      setActionMsg('Konfigurasi aplikasi berhasil disimpan.');
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan.');
    } finally {
      setSubmitting(false);
    }
  };

  const openAddAdminModal = () => {
    if (!isMasterAdmin) return;
    setAdminForm({ name: '', username: '', role: 'guru', schoolName: '', password: '' });
    setAdminModalState({ open: true, editing: null });
  };

  const openEditAdminModal = (adm: AdminAccount) => {
    if (!isMasterAdmin) return;
    setAdminForm({
      name: adm.name,
      username: adm.username,
      role: normalizeStaffRole(adm.role),
      schoolName: adm.schoolName || '',
      password: '',
    });
    setAdminModalState({ open: true, editing: adm });
  };

  const handleSaveAdminAccount = async (e: FormEvent) => {
    e.preventDefault();
    if (!isMasterAdmin) return;
    setSubmitting(true);
    setError(null);
    try {
      const editing = adminModalState.editing;
      if (!editing && adminForm.password.trim().length < 4) {
        setError('Kata sandi akun baru minimal 4 karakter.');
        setSubmitting(false);
        return;
      }
      await api.upsertAdmin(
        {
          id: editing?.id,
          name: adminForm.name,
          username: adminForm.username,
          role: adminForm.role,
          schoolName: adminForm.schoolName,
          password: adminForm.password.trim() || undefined,
        },
        session
      );
      setAdminModalState({ open: false, editing: null });
      setActionMsg(
        editing
          ? `Akun ${adminForm.name} berhasil diperbarui.`
          : 'Akun staf baru berhasil ditambahkan.'
      );
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan akun staf.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAdminAccount = async (adminId: string) => {
    if (!isMasterAdmin) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.deleteAdmin(adminId, session);
      setConfirmDeleteAdminId(null);
      setActionMsg('Akun staf berhasil dihapus.');
      onSyncFromCache();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus akun staf.');
    } finally {
      setSubmitting(false);
    }
  };

  const staffDisplayName = isTeacher
    ? `${session.user.name} · ${teacherSchool}`
    : session.user.name;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <TopBar
        theme={theme}
        onToggleTheme={onToggleTheme}
        role={session.role}
        userName={staffDisplayName}
        navItems={navItems}
        activeNav={activeTab}
        onSelectNav={(id) => handleSelectTab(id as StaffDashboardTab)}
        onLogout={onLogout}
      />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Mobile Tab Bar */}
        <div className="md:hidden mb-6 flex items-center gap-1 overflow-x-auto p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id as StaffDashboardTab)}
              className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === item.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-1">
            <div className="px-3 py-2 space-y-0.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {isMasterAdmin ? 'Panel Admin Master' : 'Panel Guru Sekolah'}
              </div>
              {isTeacher && (
                <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 truncate">
                  {teacherSchool}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleSelectTab('overview')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {isMasterAdmin ? 'Ringkasan Sistem' : 'Ringkasan Sekolah'}
              </span>
            </button>

            {isMasterAdmin && (
              <button
                type="button"
                onClick={() => handleSelectTab('schools')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === 'schools'
                    ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" />
                <span className="truncate">Sekolah &amp; Riwayat</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleSelectTab('students')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'students'
                  ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span className="truncate">Peserta Didik</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('questions')}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === 'questions'
                  ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">Soal per Bab</span>
            </button>

            {isMasterAdmin && (
              <button
                type="button"
                onClick={() => handleSelectTab('settings')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Settings className="w-4 h-4 shrink-0" />
                <span className="truncate">Pengaturan &amp; Database</span>
              </button>
            )}
          </aside>

          {/* Main Dashboard Viewport */}
          <main className="lg:col-span-9 space-y-6">
            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center justify-between gap-3"
              >
                <span>{error}</span>
                <button type="button" onClick={() => setError(null)} aria-label="Tutup pesan galat">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {actionMsg && (
              <div
                role="status"
                className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center justify-between gap-3"
              >
                <span>{actionMsg}</span>
                <button type="button" onClick={() => setActionMsg(null)} aria-label="Tutup pemberitahuan">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                      {isTeacher
                        ? `Ringkasan Capaian — ${teacherSchool}`
                        : `Ringkasan Capaian Lintas Sekolah`}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Tahun Ajaran {settings.academicYear} · KKM {settings.passingScore}
                      {isMasterAdmin
                        ? ` · ${schoolSummaries.length} Sekolah Terdaftar`
                        : ' · Khusus Peserta Didik Sekolah Anda'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={syncing}
                    onClick={() => onRefreshData()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    <span>{syncing ? 'Memuat...' : 'Segarkan Data'}</span>
                  </button>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isTeacher ? 'Siswa Sekolah Anda' : 'Total Peserta Didik'}
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {classMetrics.totalStudents}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Rata-Rata Nilai
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {classMetrics.avgClassScore}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Total Bab Tuntas
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {classMetrics.totalChaptersDone}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {isMasterAdmin ? 'Jumlah Sekolah' : 'Total Soal Tersedia'}
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {isMasterAdmin ? availableSchools.length : questions.length}
                    </div>
                  </div>
                </div>

                {/* Recharts Analytics Charts (school filter shown ONLY to Admin Master) */}
                <AdminAnalyticsCharts
                  students={scopedStudents}
                  quizResults={scopedQuizResults}
                  passingScore={settings.passingScore}
                  theme={theme}
                  showSchoolFilter={isMasterAdmin}
                />

                {/* Student Performance Table */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      {isTeacher
                        ? `Peringkat Belajar — ${teacherSchool}`
                        : 'Peringkat Progres Belajar Siswa'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleSelectTab('students')}
                      className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                    >
                      Kelola Semua Siswa
                    </button>
                  </div>

                  {scopedStudents.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {isTeacher
                          ? `Belum ada peserta didik terdaftar untuk ${teacherSchool}.`
                          : 'Belum ada data peserta didik yang terdaftar.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSelectTab('students')}
                        className="mt-3 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
                      >
                        Tambah atau Impor Siswa
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                            <th className="py-3 px-6">Nama Peserta Didik</th>
                            <th className="py-3 px-4">Sekolah</th>
                            <th className="py-3 px-4">Kelas</th>
                            <th className="py-3 px-4 text-right">Bab Selesai</th>
                            <th className="py-3 px-4 text-right">Rata-Rata</th>
                            <th className="py-3 px-6 text-right">Ujian TKAD</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                          {[...scopedStudents]
                            .sort((a, b) => b.progress.xp - a.progress.xp)
                            .slice(0, 10)
                            .map((stu, idx) => {
                              const st = computeStudentStats(stu.progress, masterChapters.length);
                              const bestExam = getBestExamScore(stu.progress);
                              const examCount = getCompletedExamCount(stu.progress);
                              return (
                                <tr
                                  key={`${stu.id || stu.username}_${idx}`}
                                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                                >
                                  <td className="py-3 px-6 font-semibold text-slate-900 dark:text-white">
                                    {stu.name}
                                  </td>
                                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                                    {stu.schoolName || '-'}
                                  </td>
                                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                                    {stu.kelas}
                                  </td>
                                  <td className="py-3 px-4 text-right font-mono-nums text-xs text-slate-700 dark:text-slate-200">
                                    {st.doneCount} / {masterChapters.length}
                                  </td>
                                  <td className="py-3 px-4 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                                    {st.avgScore}
                                  </td>
                                  <td className="py-3 px-6 text-right font-mono-nums font-semibold text-slate-700 dark:text-slate-200">
                                    {bestExam !== null ? `${bestExam} (${examCount}/${EXAM_PACKAGES.length})` : '-'}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                {/* Quiz Results History */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Riwayat Hasil Kuis Terbaru
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {scopedQuizResults.length} catatan
                    </span>
                  </div>

                  {scopedQuizResults.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      Belum ada pengiriman hasil kuis dari peserta didik pada cakupan ini.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                            <th className="py-3 px-6">Peserta</th>
                            <th className="py-3 px-4">Materi Kuis</th>
                            <th className="py-3 px-4 text-right">Benar</th>
                            <th className="py-3 px-6 text-right">Skor</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                          {scopedQuizResults.slice(0, 10).map((res, idx) => (
                            <tr key={`${res.id}_${idx}`} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                              <td className="py-3 px-6">
                                <div className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
                                  {res.studentName || res.username}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {res.kelas || '-'}
                                  {res.schoolName ? ` · ${res.schoolName}` : ''}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-xs text-slate-700 dark:text-slate-300">
                                {res.chapterTitle}
                              </td>
                              <td className="py-3 px-4 text-right font-mono-nums text-xs text-slate-600 dark:text-slate-300">
                                {res.correctCount}/{res.totalQuestions || '-'}
                              </td>
                              <td className="py-3 px-6 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                                {res.score}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* Admin Master ONLY: Schools & School Change History Tab */}
            {isMasterAdmin && activeTab === 'schools' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    Daftar Sekolah &amp; Riwayat Perubahan
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Pantau rekapitulasi siswa, guru, serta perpindahan sekolah yang dilakukan oleh peserta didik atau staf.
                  </p>
                </div>

                {/* Schools Table */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Rekapitulasi per Sekolah ({schoolSummaries.length})
                      </h2>
                    </div>
                  </div>

                  {schoolSummaries.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      Belum ada data sekolah yang terdaftar.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                            <th className="py-3 px-6">Nama Sekolah</th>
                            <th className="py-3 px-3 text-right">Siswa</th>
                            <th className="py-3 px-3 text-right">Guru</th>
                            <th className="py-3 px-3 text-right">Rata-Rata</th>
                            <th className="py-3 px-3 text-right">Lulus KKM</th>
                            <th className="py-3 px-6 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                          {schoolSummaries.map((sch) => (
                            <tr
                              key={sch.schoolKey}
                              className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                            >
                              <td className="py-3 px-6 font-semibold text-slate-900 dark:text-white">
                                {sch.schoolName}
                              </td>
                              <td className="py-3 px-3 text-right font-mono-nums text-xs text-slate-700 dark:text-slate-200">
                                {sch.studentCount}
                              </td>
                              <td className="py-3 px-3 text-right font-mono-nums text-xs text-slate-700 dark:text-slate-200">
                                {sch.teacherCount}
                              </td>
                              <td className="py-3 px-3 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                                {sch.avgScore}
                              </td>
                              <td className="py-3 px-3 text-right font-mono-nums text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                                {sch.passRate}%
                              </td>
                              <td className="py-3 px-6 text-right">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSchoolFilter(
                                      sch.isUnassigned ? '__unassigned__' : sch.schoolName
                                    );
                                    handleSelectTab('students');
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 whitespace-nowrap"
                                >
                                  Lihat Siswa
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                {/* School Change History Audit Log */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-amber-500" />
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Riwayat Perubahan Nama Sekolah Peserta Didik
                      </h2>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {schoolChangeLogs.length} catatan
                    </span>
                  </div>

                  {schoolChangeLogs.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      Belum ada perubahan nama sekolah yang tercatat dari profil peserta didik.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                            <th className="py-3 px-6">Peserta Didik</th>
                            <th className="py-3 px-4">Sekolah Lama</th>
                            <th className="py-3 px-4">Sekolah Baru</th>
                            <th className="py-3 px-6 text-right">Waktu</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                          {schoolChangeLogs.slice(0, 25).map((log) => (
                            <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                              <td className="py-3 px-6">
                                <div className="font-semibold text-slate-900 dark:text-white">
                                  {log.studentName}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  @{log.username} · Oleh{' '}
                                  {log.changedBy === 'student'
                                    ? 'Siswa'
                                    : log.changedBy === 'guru'
                                      ? 'Guru'
                                      : 'Admin Master'}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                                {log.previousSchool || 'Belum Diisi'}
                              </td>
                              <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                                {log.newSchool}
                              </td>
                              <td className="py-3 px-6 text-right text-slate-500 dark:text-slate-400 tabular-nums">
                                {new Date(log.changedAt).toLocaleString('id-ID')}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </div>
            )}

            {activeTab === 'students' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                      {isTeacher
                        ? `Peserta Didik — ${teacherSchool}`
                        : 'Manajemen Peserta Didik'}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {isTeacher
                        ? 'Kelola akun siswa pada sekolah Anda, pantau rapot, atau atur ulang kata sandi.'
                        : 'Kelola akun siswa lintas sekolah, filter berdasarkan sekolah, impor massal CSV/Excel, atau atur ulang sandi.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setImportDefaultSchool(
                          isTeacher
                            ? teacherSchool
                            : schoolFilter !== 'all' && schoolFilter !== '__unassigned__'
                              ? schoolFilter
                              : availableSchools[0] ?? ''
                        );
                        setShowImportModal(true);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Impor CSV / Excel</span>
                    </button>
                    <button
                      type="button"
                      onClick={openAddStudentModal}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Siswa</span>
                    </button>
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Cari peserta didik"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={isMasterAdmin ? 'Cari nama, username, sekolah...' : 'Cari nama atau username...'}
                        className="w-full sm:w-64 pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    {isMasterAdmin && (
                      <select
                        aria-label="Filter sekolah peserta didik"
                        value={schoolFilter}
                        onChange={(e) => setSchoolFilter(e.target.value)}
                        className="px-3 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500 max-w-[210px]"
                      >
                        <option value="all">Semua Sekolah</option>
                        {availableSchools.map((sch) => (
                          <option key={sch} value={sch}>
                            {sch}
                          </option>
                        ))}
                        {hasUnassignedStudents && (
                          <option value="__unassigned__">Belum Diisi Sekolah</option>
                        )}
                      </select>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    {['all', '6A', '6B', '6C', '6D'].map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setClassFilter(cls)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          classFilter === cls
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {cls === 'all' ? 'Semua' : cls}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Students Table (Desktop) & Cards (Mobile) */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  {filteredStudents.length === 0 ? (
                    <div className="p-10 text-center">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        Belum ada peserta didik yang sesuai filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setClassFilter('all');
                          setSchoolFilter('all');
                        }}
                        className="mt-3 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
                      >
                        Reset Filter
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Mobile Card View */}
                      <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredStudents.map((stu, idx) => {
                          const st = computeStudentStats(stu.progress, masterChapters.length);
                          const isConfirmingDel = confirmDeleteStudentId === stu.id;

                          return (
                            <div key={`${stu.id || stu.username}_m_${idx}`} className="p-4 space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="font-semibold text-sm text-slate-900 dark:text-white">
                                    {stu.name}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                    Kelas {stu.kelas} · @{stu.username}
                                  </div>
                                  <div className="text-xs font-medium text-sky-700 dark:text-sky-400 mt-0.5">
                                    {stu.schoolName || 'Sekolah belum diisi'}
                                  </div>
                                </div>
                                <div className="text-right tabular-nums">
                                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                                    Nilai {st.avgScore}
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400">
                                    {st.doneCount}/{masterChapters.length} Bab · {stu.progress.xp} XP
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-1">
                                <span
                                  className={`text-xs font-medium ${
                                    stu.hasPassword
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-amber-600 dark:text-amber-400'
                                  }`}
                                >
                                  {stu.hasPassword ? 'Sandi aktif' : 'Sandi belum diatur'}
                                </span>

                                {isConfirmingDel ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={submitting}
                                      onClick={() => handleDeleteStudent(stu.id)}
                                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
                                    >
                                      Hapus
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteStudentId(null)}
                                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                ) : (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      aria-label={`Lihat detail ${stu.name}`}
                                      onClick={() => setDetailStudent(stu)}
                                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Edit data ${stu.name}`}
                                      onClick={() => openEditStudentModal(stu)}
                                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Atur kata sandi ${stu.name}`}
                                      onClick={() => {
                                        setResetPwdStudent(stu);
                                        setNewStudentPwd('');
                                      }}
                                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                                    >
                                      <KeyRound className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={`Hapus ${stu.name}`}
                                      onClick={() => setConfirmDeleteStudentId(stu.id)}
                                      className="p-2 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Desktop Table View */}
                      <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                              <th className="py-3 px-5">Nama &amp; Username</th>
                              <th className="py-3 px-3">Nama Sekolah</th>
                              <th className="py-3 px-3">Kelas</th>
                              <th className="py-3 px-3 text-right">Bab</th>
                              <th className="py-3 px-3 text-right">Poin XP</th>
                              <th className="py-3 px-3 text-right">Nilai</th>
                              <th className="py-3 px-5 text-right">Aksi</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                            {filteredStudents.map((stu, idx) => {
                              const st = computeStudentStats(stu.progress, masterChapters.length);
                              const isConfirmingDel = confirmDeleteStudentId === stu.id;

                              return (
                                <tr
                                  key={`${stu.id || stu.username}_d_${idx}`}
                                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                                >
                                  <td className="py-3 px-5">
                                    <div className="font-semibold text-slate-900 dark:text-white">
                                      {stu.name}
                                    </div>
                                    <div className="text-xs font-mono-nums text-slate-500 dark:text-slate-400">
                                      @{stu.username}
                                    </div>
                                  </td>
                                  <td className="py-3 px-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                                    {stu.schoolName || (
                                      <span className="text-amber-600 dark:text-amber-400">
                                        Belum diisi
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-3 px-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    {stu.kelas}
                                  </td>
                                  <td className="py-3 px-3 text-right font-mono-nums text-xs text-slate-700 dark:text-slate-200">
                                    {st.doneCount}/{masterChapters.length}
                                  </td>
                                  <td className="py-3 px-3 text-right font-mono-nums text-xs text-slate-700 dark:text-slate-200">
                                    {stu.progress.xp}
                                  </td>
                                  <td className="py-3 px-3 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                                    {st.avgScore}
                                  </td>
                                  <td className="py-3 px-5 text-right">
                                    {isConfirmingDel ? (
                                      <div className="inline-flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          disabled={submitting}
                                          onClick={() => handleDeleteStudent(stu.id)}
                                          className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
                                        >
                                          Hapus
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteStudentId(null)}
                                          className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                                        >
                                          Batal
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="inline-flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          aria-label={`Lihat detail ${stu.name}`}
                                          onClick={() => setDetailStudent(stu)}
                                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                        >
                                          <Eye className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Edit data ${stu.name}`}
                                          onClick={() => openEditStudentModal(stu)}
                                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                        >
                                          <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Atur kata sandi ${stu.name}`}
                                          onClick={() => {
                                            setResetPwdStudent(stu);
                                            setNewStudentPwd('');
                                          }}
                                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                        >
                                          <KeyRound className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          type="button"
                                          aria-label={`Hapus ${stu.name}`}
                                          onClick={() => setConfirmDeleteStudentId(stu.id)}
                                          className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </section>
              </div>
            )}

            {activeTab === 'questions' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                      Manajemen Soal per Bab &amp; Bank Soal
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Pilih bab di sebelah kiri untuk membaca, mengedit, menambah soal (Pilihan Ganda, MCMA, Kategori), atau menyertakan gambar ilustrasi.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditorState({ open: true, question: null })}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Soal di Bab Ini</span>
                  </button>
                </div>

                {/* Split Workspace: Chapter Menu + Chapter Questions */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  {/* Chapter Menu */}
                  <section className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-3">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                      <input
                        type="search"
                        aria-label="Cari bab soal"
                        value={chapterSearch}
                        onChange={(e) => setChapterSearch(e.target.value)}
                        placeholder="Cari bab..."
                        className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                      />
                    </div>

                    <div
                      aria-label="Daftar bab bank soal"
                      className="max-h-[460px] overflow-y-auto space-y-1 pr-1"
                    >
                      {filteredChapterMenu.map((item) => {
                        const isSelected = selectedChapterTarget === item.id;
                        const count = questionCountsByTarget.get(String(item.id)) ?? 0;
                        return (
                          <button
                            key={String(item.id)}
                            type="button"
                            onClick={() => setSelectedChapterTarget(item.id)}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-semibold transition-colors ${
                              isSelected
                                ? 'bg-sky-600 text-white'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span className="truncate">{item.label}</span>
                            <span
                              className={`font-mono-nums text-[11px] shrink-0 ${
                                isSelected ? 'text-sky-100' : 'text-slate-400'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* Questions List for Selected Chapter */}
                  <section className="md:col-span-8 space-y-4">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-base font-bold text-slate-900 dark:text-white">
                          {selectedChapterTitle}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {chapterQuestions.length} soal ditampilkan
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                        {(
                          [
                            { id: 'all', label: 'Semua' },
                            { id: 'pg', label: 'PG' },
                            { id: 'mcma', label: 'MCMA' },
                            { id: 'kategori', label: 'Kategori' },
                          ] as const
                        ).map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setQuestionTypeFilter(t.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                              questionTypeFilter === t.id
                                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {chapterQuestions.length === 0 ? (
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                          Belum ada soal dengan filter ini pada {selectedChapterTitle}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setEditorState({ open: true, question: null })}
                          className="mt-3 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
                        >
                          Tambah Soal Baru
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {chapterQuestions.map((q, index) => {
                          const isConfirmingDel = confirmDeleteQuestionId === q.id;
                          return (
                            <article
                              key={q.id}
                              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  <span className="font-mono-nums font-bold text-slate-700 dark:text-slate-200">
                                    No. {index + 1}
                                  </span>{' '}
                                  · {getQuestionTypeLabel(q.type)} · {q.indicator} · {q.cognitive}
                                </div>

                                {isConfirmingDel ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteQuestion(q.id)}
                                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
                                    >
                                      Hapus
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteQuestionId(null)}
                                      className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                ) : (
                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => setEditorState({ open: true, question: q })}
                                      aria-label={`Edit soal nomor ${index + 1}`}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                                    >
                                      <Pencil className="w-3 h-3" />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteQuestionId(q.id)}
                                      aria-label={`Hapus soal nomor ${index + 1}`}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 whitespace-nowrap"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                      <span>Hapus</span>
                                    </button>
                                  </div>
                                )}
                              </div>

                              {q.imageUrl && (
                                <div>
                                  <QuestionPreviewImage
                                    src={q.imageUrl}
                                    alt={`Ilustrasi soal ${index + 1}`}
                                  />
                                </div>
                              )}

                              <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed whitespace-pre-line">
                                {q.question}
                              </p>

                              {q.type === 'pg' && q.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                                  {q.options.map((opt, idx) => (
                                    <div
                                      key={idx}
                                      className={`px-3 py-2 rounded-lg border ${
                                        idx === q.key
                                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-semibold'
                                          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                                      }`}
                                    >
                                      {String.fromCharCode(65 + idx)}. {opt}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {q.type === 'mcma' && q.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                                  {q.options.map((opt, idx) => {
                                    const isKey = q.keys?.includes(idx);
                                    return (
                                      <div
                                        key={idx}
                                        className={`px-3 py-2 rounded-lg border flex items-center gap-2 ${
                                          isKey
                                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 font-semibold'
                                            : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                                        }`}
                                      >
                                        <span>{isKey ? '[✓]' : '[ ]'}</span>
                                        <span>
                                          {String.fromCharCode(65 + idx)}. {opt}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              {q.type === 'kategori' && q.statements && (
                                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
                                  <div className="grid grid-cols-12 bg-slate-50 dark:bg-slate-800/50 font-semibold text-slate-600 dark:text-slate-300 px-3 py-2 border-b border-slate-200 dark:border-slate-800">
                                    <div className="col-span-8">Pernyataan</div>
                                    <div className="col-span-4 text-right">Kunci</div>
                                  </div>
                                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {q.statements.map((stmt, sIdx) => (
                                      <div key={sIdx} className="grid grid-cols-12 px-3 py-2 items-center gap-2">
                                        <div className="col-span-8 text-slate-700 dark:text-slate-200">
                                          {stmt.text}
                                        </div>
                                        <div className="col-span-4 text-right font-semibold text-emerald-600 dark:text-emerald-400">
                                          {q.categories?.[stmt.answer] ?? (stmt.answer === 0 ? 'Benar' : 'Salah')}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              <div className="text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                                <span className="font-semibold text-slate-600 dark:text-slate-300">
                                  Pembahasan:
                                </span>{' '}
                                {q.explanation}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            )}

            {/* Admin Master ONLY: Settings & Database Panel */}
            {isMasterAdmin && activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    Pengaturan Sistem &amp; Koneksi Database
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Halaman khusus Admin Master untuk mengelola koneksi Google Apps Script Web App, konfigurasi KKM, serta akun Admin Master &amp; Guru.
                  </p>
                </div>

                {/* Panel 1: GAS Connection (strictly Admin Master) */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Database className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                      <div>
                        <h2 className="text-base font-bold text-slate-900 dark:text-white">
                          Koneksi Google Apps Script &amp; Google Drive
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {isUrlOverridden ? 'Menggunakan URL kustom (localStorage)' : 'Menggunakan URL endpoint default'} ·{' '}
                          {lastSyncedAt
                            ? `Sinkron terakhir: ${new Date(lastSyncedAt).toLocaleString('id-ID')}`
                            : 'Belum tersinkron'}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        connected
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {connected ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
                      <span>{connected ? 'Terhubung' : 'Mode Cache Lokal'}</span>
                    </span>
                  </div>

                  {pingResult && (
                    <div
                      role="status"
                      className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium"
                    >
                      {pingResult}
                    </div>
                  )}

                  <form onSubmit={handleSaveGasUrl} className="space-y-3">
                    <div>
                      <label htmlFor="gas-url-input" className="block text-xs font-semibold mb-1">
                        URL Web App Google Apps Script
                      </label>
                      <input
                        id="gas-url-input"
                        type="url"
                        required
                        value={gasUrlInput}
                        onChange={(e) => setGasUrlInput(e.target.value)}
                        placeholder="https://script.google.com/macros/s/.../exec"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-mono-nums rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold whitespace-nowrap"
                      >
                        Simpan URL Override
                      </button>
                      {isUrlOverridden && (
                        <button
                          type="button"
                          onClick={handleResetGasUrl}
                          className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                        >
                          Reset URL Default
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={pingLoading}
                        onClick={handleTestConnection}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <Wifi className="w-3.5 h-3.5" />
                        <span>{pingLoading ? 'Menguji...' : 'Tes Koneksi (Ping)'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={syncing}
                        onClick={() => onRefreshData()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                        <span>{syncing ? 'Menyinkronkan...' : 'Sinkronkan Ulang Data'}</span>
                      </button>
                    </div>
                  </form>
                </section>

                {/* Panel 2: Application Settings */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Konfigurasi Aplikasi Pembelajaran
                  </h2>

                  <form onSubmit={handleSaveAppSettings} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="setting-school" className="block text-xs font-semibold mb-1">
                          Nama Portal / Penyelenggara
                        </label>
                        <input
                          id="setting-school"
                          type="text"
                          required
                          value={settingsForm.schoolName}
                          onChange={(e) =>
                            setSettingsForm((s) => ({ ...s, schoolName: e.target.value }))
                          }
                          className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                        />
                      </div>
                      <div>
                        <label htmlFor="setting-year" className="block text-xs font-semibold mb-1">
                          Tahun Ajaran
                        </label>
                        <input
                          id="setting-year"
                          type="text"
                          required
                          value={settingsForm.academicYear}
                          onChange={(e) =>
                            setSettingsForm((s) => ({ ...s, academicYear: e.target.value }))
                          }
                          className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <div>
                        <label htmlFor="setting-kkm" className="block text-xs font-semibold mb-1">
                          Nilai Ketuntasan Minimal (KKM)
                        </label>
                        <input
                          id="setting-kkm"
                          type="number"
                          min={10}
                          max={100}
                          required
                          value={settingsForm.passingScore}
                          onChange={(e) =>
                            setSettingsForm((s) => ({
                              ...s,
                              passingScore: Number(e.target.value) || 70,
                            }))
                          }
                          className="w-full px-3.5 py-2 text-sm font-mono-nums rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                        />
                      </div>

                      <label className="inline-flex items-center gap-2.5 pt-4 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settingsForm.allowStudentRegistration}
                          onChange={(e) =>
                            setSettingsForm((s) => ({
                              ...s,
                              allowStudentRegistration: e.target.checked,
                            }))
                          }
                          className="w-4 h-4 rounded text-sky-600"
                        />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Izinkan peserta didik mendaftar akun secara mandiri
                        </span>
                      </label>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-xs font-bold whitespace-nowrap"
                      >
                        {submitting ? 'Menyimpan...' : 'Simpan Pengaturan'}
                      </button>
                    </div>
                  </form>
                </section>

                {/* Panel 3: Master Admin & Teacher Account CRUD */}
                <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Manajemen Akun Admin Master &amp; Guru Sekolah ({admins.length})
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={openAddAdminModal}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Akun Staf</span>
                    </button>
                  </div>

                  {admins.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      Belum ada daftar akun staf yang tersinkron.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {admins.map((adm) => {
                        const isSelf =
                          adm.id === session.user.id ||
                          adm.username === session.user.username;
                        const isConfirmingDel = confirmDeleteAdminId === adm.id;
                        const roleCanonical = normalizeStaffRole(adm.role);

                        return (
                          <div
                            key={adm.id || adm.username}
                            className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                {adm.name}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-nums">
                                @{adm.username} · {getStaffRoleLabel(adm.role)}
                                {roleCanonical === 'guru'
                                  ? ` · ${adm.schoolName || 'Sekolah belum diatur'}`
                                  : ' · Seluruh Sekolah'}
                                {isSelf ? ' · Akun aktif saat ini' : ''}
                              </div>
                            </div>

                            {isConfirmingDel ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={submitting}
                                  onClick={() => handleDeleteAdminAccount(adm.id)}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
                                >
                                  Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAdminId(null)}
                                  className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                                >
                                  Batal
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  aria-label={`Edit staf ${adm.name}`}
                                  onClick={() => openEditAdminModal(adm)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={isSelf || admins.length <= 1}
                                  aria-label={`Hapus staf ${adm.name}`}
                                  onClick={() => setConfirmDeleteAdminId(adm.id)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-xs font-semibold text-rose-600 dark:text-rose-400 disabled:opacity-40 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Hapus</span>
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modal: Student Detail */}
      {detailStudent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail progres ${detailStudent.name}`}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {detailStudent.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {detailStudent.schoolName || 'Sekolah belum diisi'} · Kelas {detailStudent.kelas} · @{detailStudent.username} · {detailStudent.progress.xp} XP
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailStudent(null)}
                aria-label="Tutup detail siswa"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>{detailStudent.progress.badgesUnlocked.length} Lencana Terbuka</span>
                </span>
                <span className="tabular-nums">
                  Nilai Terbaik Ujian: {getBestExamScore(detailStudent.progress) ?? '-'}
                </span>
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
                {EXAM_PACKAGES.map((pkg) => {
                  const examScoresMap = getEffectiveExamScores(detailStudent.progress);
                  const sc = examScoresMap[pkg.id];
                  return (
                    <div key={pkg.id} className="px-4 py-2 flex items-center justify-between text-xs bg-slate-50/50 dark:bg-slate-800/20">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {pkg.title}
                      </span>
                      <span className="font-mono-nums font-bold text-sky-700 dark:text-sky-300">
                        {typeof sc === 'number' ? sc : '-'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
                {masterChapters.map((ch) => {
                  const score = detailStudent.progress.quizScores[ch.id];
                  return (
                    <div key={ch.id} className="px-4 py-2.5 flex items-center justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-200">
                        Bab {ch.id}. {ch.title}
                      </span>
                      <span className="font-mono-nums font-bold text-slate-900 dark:text-white">
                        {score !== undefined ? score : '-'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Reset Student Password */}
      {resetPwdStudent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Atur kata sandi ${resetPwdStudent.name}`}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Atur Kata Sandi Siswa
              </h2>
              <button
                type="button"
                onClick={() => setResetPwdStudent(null)}
                aria-label="Tutup modal kata sandi"
                className="p-1 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Atur kata sandi baru untuk <strong>{resetPwdStudent.name}</strong> (@{resetPwdStudent.username}).
            </p>
            <form onSubmit={handleResetStudentPassword} className="space-y-4">
              <div>
                <label htmlFor="admin-reset-student-pwd" className="block text-xs font-semibold mb-1.5">
                  Kata Sandi Baru (min. 4 karakter)
                </label>
                <input
                  id="admin-reset-student-pwd"
                  type="password"
                  required
                  minLength={4}
                  value={newStudentPwd}
                  onChange={(e) => setNewStudentPwd(e.target.value)}
                  placeholder="Masukkan kata sandi baru"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setResetPwdStudent(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
                >
                  Simpan Sandi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add / Edit Student */}
      {studentModalState.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={studentModalState.editing ? 'Edit peserta didik' : 'Tambah akun peserta didik'}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {studentModalState.editing ? 'Edit Peserta Didik' : 'Tambah Peserta Didik'}
              </h2>
              <button
                type="button"
                onClick={() => setStudentModalState({ open: false, editing: null })}
                aria-label="Tutup modal siswa"
                className="p-1 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveStudent} className="space-y-3.5">
              <div>
                <label htmlFor="admin-add-name" className="block text-xs font-semibold mb-1">
                  Nama Lengkap
                </label>
                <input
                  id="admin-add-name"
                  type="text"
                  required
                  value={studentForm.name}
                  onChange={(e) => setStudentForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Nama siswa"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div>
                <label htmlFor="admin-add-school" className="block text-xs font-semibold mb-1">
                  Nama Sekolah <span className="text-rose-500">*</span>
                </label>
                <input
                  id="admin-add-school"
                  type="text"
                  required
                  minLength={3}
                  disabled={isTeacher}
                  list="staff-schools-list"
                  value={isTeacher ? teacherSchool : studentForm.schoolName}
                  onChange={(e) => setStudentForm((f) => ({ ...f, schoolName: e.target.value }))}
                  placeholder="contoh: SDN 1 Sleman"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 disabled:opacity-75"
                />
                {isMasterAdmin && availableSchools.length > 0 && (
                  <datalist id="staff-schools-list">
                    {availableSchools.map((sch) => (
                      <option key={sch} value={sch} />
                    ))}
                  </datalist>
                )}
                {isTeacher && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Peserta didik otomatis tertaut ke {teacherSchool}.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="admin-add-kelas" className="block text-xs font-semibold mb-1">
                    Kelas
                  </label>
                  <select
                    id="admin-add-kelas"
                    value={studentForm.kelas}
                    onChange={(e) => setStudentForm((f) => ({ ...f, kelas: e.target.value }))}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="6A">6A</option>
                    <option value="6B">6B</option>
                    <option value="6C">6C</option>
                    <option value="6D">6D</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-add-username" className="block text-xs font-semibold mb-1">
                    Username / NIS
                  </label>
                  <input
                    id="admin-add-username"
                    type="text"
                    required
                    value={studentForm.username}
                    onChange={(e) => setStudentForm((f) => ({ ...f, username: e.target.value }))}
                    placeholder="contoh: nadia.6a"
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="admin-add-password" className="block text-xs font-semibold mb-1">
                  {studentModalState.editing
                    ? 'Kata Sandi Baru (kosongkan jika tidak diubah)'
                    : 'Kata Sandi / PIN Awal'}
                </label>
                <input
                  id="admin-add-password"
                  type="password"
                  required={!studentModalState.editing}
                  minLength={studentModalState.editing ? 0 : 4}
                  value={studentForm.password}
                  onChange={(e) => setStudentForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="Minimal 4 karakter"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStudentModalState({ open: false, editing: null })}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Akun'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Bulk Import Students (CSV / Excel Paste) */}
      {showImportModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Impor massal peserta didik"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Impor Massal Peserta Didik (CSV / Excel)
              </h2>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                aria-label="Tutup modal impor siswa"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Format kolom: <strong>Nama Lengkap, Username/NIS, Kelas, Nama Sekolah, Kata Sandi</strong> (atau 4 kolom jika memakai sekolah bawaan).
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadCsvTemplate}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Template CSV</span>
                  </button>
                  <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-semibold cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Pilih File CSV</span>
                    <input
                      type="file"
                      accept=".csv,.tsv,.txt"
                      onChange={handleImportFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="import-default-school" className="block text-xs font-semibold mb-1">
                  Sekolah Bawaan untuk Impor
                </label>
                <input
                  id="import-default-school"
                  type="text"
                  disabled={isTeacher}
                  list="import-schools-list"
                  value={isTeacher ? teacherSchool : importDefaultSchool}
                  onChange={(e) => setImportDefaultSchool(e.target.value)}
                  placeholder="contoh: SDN 1 Sleman (dipakai jika CSV 4 kolom)"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 disabled:opacity-75"
                />
                {isMasterAdmin && availableSchools.length > 0 && (
                  <datalist id="import-schools-list">
                    {availableSchools.map((sch) => (
                      <option key={sch} value={sch} />
                    ))}
                  </datalist>
                )}
              </div>

              <textarea
                rows={5}
                aria-label="Data impor siswa CSV atau Excel"
                value={importRawText}
                onChange={(e) => setImportRawText(e.target.value)}
                placeholder={'Nama Lengkap,Username/NIS,Kelas,Nama Sekolah,Kata Sandi\nRafi Ahmad,rafi.6a,6A,SDN 1 Sleman,1234\nSiti Nurhaliza,siti.6b,6B,SDN 1 Sleman,1234'}
                className="w-full px-3.5 py-2.5 text-xs font-mono-nums rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
              />

              {parsedImport.skipped.length > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs space-y-1">
                  <div className="font-semibold">
                    {parsedImport.skipped.length} baris dilewati:
                  </div>
                  {parsedImport.skipped.slice(0, 4).map((s) => (
                    <div key={s.line}>
                      Baris {s.line}: {s.reason}
                    </div>
                  ))}
                </div>
              )}

              {parsedImport.rows.length > 0 && (
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                    Pratinjau ({parsedImport.rows.length} siswa siap diimpor)
                  </div>
                  <div className="max-h-40 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {parsedImport.rows.map((r) => (
                      <div key={r.username} className="px-4 py-2 flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {r.name}
                        </span>
                        <span className="font-mono-nums text-slate-500 dark:text-slate-400">
                          @{r.username} · {r.kelas} · {isTeacher ? teacherSchool : r.schoolName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={submitting || parsedImport.rows.length === 0}
                onClick={handleSubmitBulkImport}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold"
              >
                {submitting
                  ? 'Mengimpor...'
                  : `Impor ${parsedImport.rows.length} Siswa`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add / Edit Staff Account (Admin Master ONLY) */}
      {isMasterAdmin && adminModalState.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={adminModalState.editing ? 'Edit akun staf' : 'Tambah akun staf'}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {adminModalState.editing ? 'Edit Akun Staf' : 'Tambah Akun Staf'}
              </h2>
              <button
                type="button"
                onClick={() => setAdminModalState({ open: false, editing: null })}
                aria-label="Tutup modal staf"
                className="p-1 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveAdminAccount} className="space-y-3.5">
              <div>
                <label htmlFor="adm-name" className="block text-xs font-semibold mb-1">
                  Nama Lengkap
                </label>
                <input
                  id="adm-name"
                  type="text"
                  required
                  value={adminForm.name}
                  onChange={(e) => setAdminForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="contoh: Ibu Sari, S.Pd."
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="adm-username" className="block text-xs font-semibold mb-1">
                    Username
                  </label>
                  <input
                    id="adm-username"
                    type="text"
                    required
                    value={adminForm.username}
                    onChange={(e) => setAdminForm((f) => ({ ...f, username: e.target.value }))}
                    placeholder="contoh: guru.sdn1"
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label htmlFor="adm-role" className="block text-xs font-semibold mb-1">
                    Peran Akun
                  </label>
                  <select
                    id="adm-role"
                    value={adminForm.role}
                    onChange={(e) => setAdminForm((f) => ({ ...f, role: e.target.value }))}
                    className="w-full px-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  >
                    <option value="guru">Guru Sekolah</option>
                    <option value="admin_master">Admin Master</option>
                  </select>
                </div>
              </div>

              {normalizeStaffRole(adminForm.role) === 'guru' && (
                <div>
                  <label htmlFor="adm-school" className="block text-xs font-semibold mb-1">
                    Sekolah yang Diampu <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="adm-school"
                    type="text"
                    required
                    minLength={3}
                    list="adm-schools-list"
                    value={adminForm.schoolName}
                    onChange={(e) => setAdminForm((f) => ({ ...f, schoolName: e.target.value }))}
                    placeholder="contoh: SDN 1 Sleman"
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                  />
                  {availableSchools.length > 0 && (
                    <datalist id="adm-schools-list">
                      {availableSchools.map((sch) => (
                        <option key={sch} value={sch} />
                      ))}
                    </datalist>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="adm-password" className="block text-xs font-semibold mb-1">
                  {adminModalState.editing
                    ? 'Kata Sandi Baru (kosongkan jika tidak diubah)'
                    : 'Kata Sandi'}
                </label>
                <input
                  id="adm-password"
                  type="password"
                  required={!adminModalState.editing}
                  minLength={adminModalState.editing ? 0 : 4}
                  value={adminForm.password}
                  onChange={(e) => setAdminForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="Minimal 4 karakter"
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAdminModalState({ open: false, editing: null })}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Akun'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add or Edit Question */}
      {editorState.open && (
        <QuestionEditorModal
          session={session}
          initialQuestion={editorState.question}
          defaultChapterId={selectedChapterTarget}
          onClose={() => setEditorState({ open: false, question: null })}
          onSaved={async (msg) => {
            setEditorState({ open: false, question: null });
            setActionMsg(msg);
            onSyncFromCache();
          }}
        />
      )}
    </div>
  );
}
