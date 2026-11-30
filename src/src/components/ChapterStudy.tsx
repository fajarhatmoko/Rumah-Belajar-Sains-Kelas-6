import { AlertCircle, ArrowLeft, BookOpen, CheckCircle2, Lightbulb, Play } from 'lucide-react';
import { getChapterDetail, getTopicInfo, masterChapters } from '../data/curriculum';

interface ChapterStudyProps {
  chapterId: number;
  onBack: () => void;
  onStartQuiz: (chapterId: number) => void;
}

export function ChapterStudy({ chapterId, onBack, onStartQuiz }: ChapterStudyProps) {
  const ch = masterChapters.find((c) => c.id === chapterId) ?? masterChapters[0];
  const info = getTopicInfo(ch.id);
  const detail = getChapterDetail(ch.id, ch.title);

  const safeYtId = /^[a-zA-Z0-9_-]{6,20}$/.test(info.ytId) ? info.ytId : 'Ibv6duDhWeU';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Materi</span>
        </button>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
          Bab {ch.id} · Halaman {ch.page} · {ch.est}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Video & Summary Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {ch.id}. {ch.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{info.desc}</p>

            <div className="mt-5 aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
              <iframe
                src={`https://www.youtube.com/embed/${safeYtId}?rel=0&playsinline=1`}
                title={`Video pembelajaran ${ch.title}`}
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-amber-200 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wide">
                Tips Pintar
              </h2>
              <p className="text-sm text-amber-950 dark:text-amber-100 mt-1 leading-relaxed">
                {info.tips}
              </p>
            </div>
          </div>
        </div>

        {/* Notes & Quiz CTA Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Catatan Penting</h2>
            </div>

            <ul className="space-y-3">
              {detail.points.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                Studi Kasus Nyata
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                {detail.caseStudy}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4" />
                <span>Jangan Sampai Keliru</span>
              </div>
              <p className="text-xs sm:text-sm text-rose-800 dark:text-rose-200 mt-1 leading-relaxed">
                {detail.misconception}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onStartQuiz(ch.id)}
              className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Mulai Kuis Bab {ch.id}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
