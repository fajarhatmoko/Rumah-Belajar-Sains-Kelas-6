import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, PlayCircle, Search } from 'lucide-react';
import { getTopicInfo, masterChapters } from '../data/curriculum';
import type { StudentProgress } from '../types';

interface ChapterListProps {
  progress: StudentProgress;
  onStudyChapter: (chapterId: number) => void;
  onStartQuiz: (chapterId: number) => void;
}

type FilterState = 'all' | 'done' | 'todo';

export function ChapterList({ progress, onStudyChapter, onStartQuiz }: ChapterListProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterState>('all');

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return masterChapters.filter((ch) => {
      const isDone = progress.completedChapters.includes(ch.id);
      if (filter === 'done' && !isDone) return false;
      if (filter === 'todo' && isDone) return false;
      if (!q) return true;
      return ch.title.toLowerCase().includes(q) || String(ch.id) === q;
    });
  }, [search, filter, progress.completedChapters]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Daftar {masterChapters.length} Bab Materi Sains
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pilih bab untuk membaca rangkuman materi atau langsung kerjakan kuis latihan.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="search"
              aria-label="Cari bab materi"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari bab atau topik..."
              className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Semua ({masterChapters.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('done')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'done'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Selesai ({progress.completedChapters.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('todo')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'todo'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Belum ({masterChapters.length - progress.completedChapters.length})
            </button>
          </div>
        </div>
      </div>

      {filteredChapters.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Tidak ada bab yang sesuai pencarian.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFilter('all');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
          >
            Tampilkan Semua Bab
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChapters.map((ch) => {
            const isDone = progress.completedChapters.includes(ch.id);
            const score = progress.quizScores[ch.id];
            const info = getTopicInfo(ch.id);

            return (
              <article
                key={ch.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-nums font-semibold">Bab {ch.id}</span>
                    <span>Hal. {ch.page} · {ch.est}</span>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 dark:text-white mt-2 leading-snug">
                    {ch.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {info.desc}
                  </p>

                  {isDone && score !== undefined && (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span className="tabular-nums">Selesai · Nilai {score}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onStudyChapter(ch.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Baca Materi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartQuiz(ch.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Kuis Bab</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
