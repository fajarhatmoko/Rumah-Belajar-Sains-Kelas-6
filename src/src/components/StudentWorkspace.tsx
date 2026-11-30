import { useState } from 'react';
import { BookOpen, Flag, Home, Medal, PieChart } from 'lucide-react';
import { api, type QuizSubmissionPayload } from '../services/api';
import type { AuthSession, QuizQuestion, StudentProgress } from '../types';
import { createEmptyProgress } from '../utils/gasHelpers';
import { applyQuizSubmission } from '../utils/learningLogic';
import { BadgeGallery } from './BadgeGallery';
import { ChapterList } from './ChapterList';
import { ChapterStudy } from './ChapterStudy';
import { QuizRunner } from './QuizRunner';
import { StudentHome } from './StudentHome';
import { StudentReport } from './StudentReport';
import { TopBar, type NavItem } from './TopBar';

export type StudentTab = 'beranda' | 'materi' | 'belajar' | 'kuis' | 'progres' | 'prestasi' | 'evaluasi';

interface StudentWorkspaceProps {
  session: AuthSession;
  bankQuestions: QuizQuestion[];
  passingScore?: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProgress: (progress: StudentProgress) => void;
  onSyncCacheData: () => void;
  onLogout: () => void;
}

const STUDENT_NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'progres', label: 'Rapot' },
  { id: 'prestasi', label: 'Lencana' },
  { id: 'evaluasi', label: 'Ujian TKAD' },
];

export function StudentWorkspace({
  session,
  bankQuestions,
  passingScore = 70,
  theme,
  onToggleTheme,
  onUpdateProgress,
  onSyncCacheData,
  onLogout,
}: StudentWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<StudentTab>('beranda');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(
    session.progress?.lastStudiedChapter ?? 1
  );

  const progress: StudentProgress = session.progress ?? createEmptyProgress();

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
      onUpdateProgress(createEmptyProgress());
    }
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
        onSelectNav={(id) => setActiveTab(id as StudentTab)}
        onLogout={onLogout}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-10">
        {activeTab === 'beranda' && (
          <StudentHome
            studentName={session.user.name}
            studentKelas={session.user.kelas}
            isGuestPreview={session.isGuestPreview}
            progress={progress}
            onOpenChapter={handleOpenChapter}
            onNavigateTab={(tab) => setActiveTab(tab)}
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
          />
        )}

        {activeTab === 'prestasi' && (
          <BadgeGallery progress={progress} onResetProgress={handleResetProgress} />
        )}

        {activeTab === 'evaluasi' && (
          <QuizRunner
            key="quiz_eval"
            chapterId="eval"
            bankQuestions={bankQuestions}
            passingScore={passingScore}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => setActiveTab('beranda')}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi seluler"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => setActiveTab('beranda')}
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
          onClick={() => setActiveTab('materi')}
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
          onClick={() => setActiveTab('progres')}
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
          onClick={() => setActiveTab('prestasi')}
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
          onClick={() => setActiveTab('evaluasi')}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            topActiveNav === 'evaluasi'
              ? 'text-sky-600 dark:text-sky-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Ujian</span>
        </button>
      </nav>
    </div>
  );
}
