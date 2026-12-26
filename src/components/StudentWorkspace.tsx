import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Flag,
  Home,
  Medal,
  PieChart,
  UserCircle,
} from 'lucide-react';
import { EXAM_PACKAGES } from '../data/examPackages';
import { api, type QuizSubmissionPayload } from '../services/api';
import type { AuthSession, ExamTarget, QuizQuestion, StudentProgress } from '../types';
import { createEmptyProgress } from '../utils/gasHelpers';
import {
  applyQuizSubmission,
  getBestExamScore,
  getCompletedExamCount,
  getEffectiveExamScores,
} from '../utils/learningLogic';
import { BadgeGallery } from './BadgeGallery';
import { ChapterList } from './ChapterList';
import { ChapterStudy } from './ChapterStudy';
import { QuizRunner } from './QuizRunner';
import { StudentHome } from './StudentHome';
import { StudentProfile } from './StudentProfile';
import { StudentReport } from './StudentReport';
import { TopBar, type NavItem } from './TopBar';

export type StudentTab =
  | 'beranda'
  | 'materi'
  | 'belajar'
  | 'kuis'
  | 'progres'
  | 'prestasi'
  | 'evaluasi'
  | 'profil';

interface StudentWorkspaceProps {
  session: AuthSession;
  bankQuestions: QuizQuestion[];
  existingSchools?: string[];
  passingScore?: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProgress: (progress: StudentProgress) => void;
  onUpdateSessionSchool: (schoolName: string, nextProgress: StudentProgress) => void;
  onSyncCacheData: () => void;
  onLogout: () => void;
}

const STUDENT_NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'progres', label: 'Rapot' },
  { id: 'prestasi', label: 'Lencana' },
  { id: 'evaluasi', label: 'Ujian TKAD' },
  { id: 'profil', label: 'Profil' },
];

export function StudentWorkspace({
  session,
  bankQuestions,
  existingSchools = [],
  passingScore = 70,
  theme,
  onToggleTheme,
  onUpdateProgress,
  onUpdateSessionSchool,
  onSyncCacheData,
  onLogout,
}: StudentWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<StudentTab>('beranda');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(
    session.progress?.lastStudiedChapter ?? 1
  );
  const [selectedExamTarget, setSelectedExamTarget] = useState<ExamTarget | null>(null);

  const progress: StudentProgress = session.progress ?? createEmptyProgress(session.user.schoolName);
  const examScores = getEffectiveExamScores(progress);
  const completedExamCount = getCompletedExamCount(progress);
  const bestExamScore = getBestExamScore(progress);
  const studentSchool = session.user.schoolName || progress.schoolName || '';

  const handleOpenChapter = (chapterId: number) => {
    setSelectedChapterId(chapterId);
    setActiveTab('belajar');
    if (!session.isGuestPreview) {
      api
        .updateStudentChapter(session, chapterId)
        .then((res) => {
          onUpdateProgress(res.progress);
          onSyncCacheData();
        })
        .catch(() => {
          onUpdateProgress({ ...progress, lastStudiedChapter: chapterId });
        });
    } else {
      onUpdateProgress({ ...progress, lastStudiedChapter: chapterId });
    }
  };

  const handleStartQuiz = (chapterId: number) => {
    setSelectedChapterId(chapterId);
    setActiveTab('kuis');
  };

  const handleStartExam = (target: ExamTarget) => {
    setSelectedExamTarget(target);
    setActiveTab('evaluasi');
  };

  const handleSelectMainTab = (tab: StudentTab) => {
    if (tab === 'evaluasi') {
      setSelectedExamTarget(null);
    }
    setActiveTab(tab);
  };

  const handleFinishQuiz = async (submission: QuizSubmissionPayload) => {
    if (!session.isGuestPreview) {
      const res = await api.submitQuizResult(session, submission);
      onUpdateProgress(res.progress);
      onSyncCacheData();
    } else {
      onUpdateProgress(applyQuizSubmission(progress, submission.chapterId, submission.score));
    }
  };

  const handleResetProgress = async () => {
    if (!session.isGuestPreview) {
      const res = await api.resetStudentProgress(session);
      onUpdateProgress(res.progress);
      onSyncCacheData();
    } else {
      onUpdateProgress(createEmptyProgress(studentSchool));
    }
  };

  const handleUpdateSchool = async (nextSchoolName: string) => {
    const res = await api.updateStudentSchool(session, nextSchoolName);
    onUpdateSessionSchool(res.schoolName, res.progress);
    onSyncCacheData();
  };

  const topActiveNav =
    activeTab === 'belajar' || activeTab === 'kuis' ? 'materi' : activeTab;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <TopBar
        theme={theme}
        onToggleTheme={onToggleTheme}
        role="student"
        userName={
          session.user.kelas
            ? `${session.user.name} (${session.user.kelas})`
            : session.user.name
        }
        navItems={STUDENT_NAV_ITEMS}
        activeNav={topActiveNav}
        onSelectNav={(id) => handleSelectMainTab(id as StudentTab)}
        onLogout={onLogout}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-10">
        {activeTab === 'beranda' && (
          <StudentHome
            studentName={session.user.name}
            studentKelas={session.user.kelas}
            studentSchool={studentSchool}
            isGuestPreview={session.isGuestPreview}
            progress={progress}
            onOpenChapter={handleOpenChapter}
            onNavigateTab={(tab) => handleSelectMainTab(tab)}
          />
        )}

        {activeTab === 'materi' && (
          <ChapterList
            progress={progress}
            onStudyChapter={handleOpenChapter}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {activeTab === 'belajar' && (
          <ChapterStudy
            chapterId={selectedChapterId}
            onBack={() => setActiveTab('materi')}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {activeTab === 'kuis' && (
          <QuizRunner
            key={`quiz_${selectedChapterId}`}
            chapterId={selectedChapterId}
            bankQuestions={bankQuestions}
            passingScore={passingScore}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => setActiveTab('materi')}
          />
        )}

        {activeTab === 'progres' && (
          <StudentReport
            progress={progress}
            passingScore={passingScore}
            onStartQuiz={handleStartQuiz}
            onStartExam={handleStartExam}
          />
        )}

        {activeTab === 'prestasi' && (
          <BadgeGallery progress={progress} onResetProgress={handleResetProgress} />
        )}

        {activeTab === 'profil' && (
          <StudentProfile
            session={session}
            progress={progress}
            existingSchools={existingSchools}
            onUpdateSchool={handleUpdateSchool}
          />
        )}

        {activeTab === 'evaluasi' &&
          (selectedExamTarget ? (
            <QuizRunner
              key={`quiz_${selectedExamTarget}`}
              chapterId={selectedExamTarget}
              bankQuestions={bankQuestions}
              passingScore={passingScore}
              onFinishQuiz={handleFinishQuiz}
              onExit={() => setSelectedExamTarget(null)}
            />
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                    Pilihan Paket Ujian TKAD IPAS
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Pilih salah satu paket ujian untuk dikerjakan secara terpisah lengkap dengan kunci jawaban dan pembahasan.
                  </p>
                </div>

                <div className="flex items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Paket Selesai: </span>
                    <strong className="font-mono-nums text-slate-900 dark:text-white">
                      {completedExamCount} / {EXAM_PACKAGES.length}
                    </strong>
                  </div>
                  <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Nilai Terbaik: </span>
                    <strong className="font-mono-nums text-sky-600 dark:text-sky-400">
                      {bestExamScore !== null ? bestExamScore : '-'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EXAM_PACKAGES.map((pkg, idx) => {
                  const score = examScores[pkg.id];
                  const hasScore = typeof score === 'number';
                  const isPass = hasScore && score >= passingScore;
                  const questionCount =
                    bankQuestions.filter((q) => q.chapterId === pkg.id).length || pkg.questionCount;
                  const isSpanFull =
                    idx === EXAM_PACKAGES.length - 1 && EXAM_PACKAGES.length % 2 === 1;

                  return (
                    <article
                      key={pkg.id}
                      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                        isSpanFull ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-sky-700 dark:text-sky-300">
                            <FileText className="w-3.5 h-3.5" />
                            <span>{pkg.sourceLabel}</span>
                          </span>

                          {hasScore ? (
                            <span
                              className={`inline-flex items-center gap-1 font-bold tabular-nums ${
                                isPass
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Nilai: {score}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Belum dikerjakan</span>
                            </span>
                          )}
                        </div>

                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                            {pkg.title}
                          </h2>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {pkg.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                        <div className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                          {questionCount} Soal · {pkg.durationMinutes} Menit
                        </div>

                        <button
                          type="button"
                          onClick={() => handleStartExam(pkg.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                            hasScore
                              ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                              : 'bg-sky-600 hover:bg-sky-700 text-white'
                          }`}
                        >
                          <span>{hasScore ? 'Kerjakan Ulang' : 'Mulai Ujian'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-1 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => handleSelectMainTab('beranda')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'beranda'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Beranda</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelectMainTab('materi')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'materi'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Materi</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelectMainTab('progres')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'progres'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <PieChart className="w-4 h-4" />
          <span>Rapot</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelectMainTab('prestasi')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'prestasi'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Medal className="w-4 h-4" />
          <span>Lencana</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelectMainTab('evaluasi')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'evaluasi'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Ujian</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelectMainTab('profil')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'profil'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <UserCircle className="w-4 h-4" />
          <span>Profil</span>
        </button>
      </nav>
    </div>
  );
}
