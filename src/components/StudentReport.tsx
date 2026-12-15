import { CheckCircle2, Clock } from 'lucide-react';
import { masterChapters } from '../data/curriculum';
import { EXAM_PACKAGES } from '../data/examPackages';
import type { ExamTarget, StudentProgress } from '../types';
import {
  computeStudentStats,
  getBestExamScore,
  getCompletedExamCount,
  getEffectiveExamScores,
} from '../utils/learningLogic';

interface StudentReportProps {
  progress: StudentProgress;
  passingScore?: number;
  onStartQuiz: (chapterId: number) => void;
  onStartExam: (target: ExamTarget) => void;
}

export function StudentReport({
  progress,
  passingScore = 70,
  onStartQuiz,
  onStartExam,
}: StudentReportProps) {
  const stats = computeStudentStats(progress, masterChapters.length);
  const examScores = getEffectiveExamScores(progress);
  const completedExamCount = getCompletedExamCount(progress);
  const bestExamScore = getBestExamScore(progress);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Rapot Belajar Peserta Didik
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Rekapitulasi ketuntasan {masterChapters.length} bab, nilai kuis, serta 5 paket ujian TKAD yang telah kamu kerjakan.
        </p>
      </div>

      {/* Overall Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Target Ketuntasan TKAD
            </span>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
              {stats.pct}%
            </div>
          </div>
          <div className="text-right text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <div>
              {stats.doneCount} dari {masterChapters.length} Bab Selesai · {completedExamCount} dari{' '}
              {EXAM_PACKAGES.length} Paket Ujian
            </div>
            <div className="mt-0.5 font-semibold text-slate-700 dark:text-slate-200">
              Rata-rata Nilai Bab: {stats.avgScore} · Nilai Terbaik Ujian: {bestExamScore ?? '-'}
            </div>
          </div>
        </div>

        <div className="mt-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
          <div
            className="bg-emerald-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${stats.pct}%` }}
          />
        </div>
      </section>

      {/* Exam Packages Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Nilai Paket Ujian TKAD
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {EXAM_PACKAGES.length} Paket · KKM: {passingScore}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                <th className="py-3 px-6 w-28">Paket</th>
                <th className="py-3 px-4">Nama Ujian</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Nilai</th>
                <th className="py-3 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {EXAM_PACKAGES.map((pkg) => {
                const score = examScores[pkg.id];
                const hasScore = typeof score === 'number';
                const isPass = hasScore && score >= passingScore;

                return (
                  <tr
                    key={pkg.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-6 font-mono-nums text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {pkg.shortLabel}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                      {pkg.title}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {hasScore ? (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isPass
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isPass ? 'Tuntas' : 'Perlu Latihan'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Belum dikerjakan</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                      {hasScore ? score : '-'}
                    </td>
                    <td className="py-3 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onStartExam(pkg.id)}
                        className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        {hasScore ? 'Kerjakan Ulang' : 'Mulai Ujian'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Score Table */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Nilai Kuis per Bab</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            KKM: {passingScore}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                <th className="py-3 px-6 w-16">Bab</th>
                <th className="py-3 px-4">Materi</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Nilai</th>
                <th className="py-3 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {masterChapters.map((ch) => {
                const score = progress.quizScores[ch.id];
                const hasScore = score !== undefined;
                const isPass = hasScore && score >= passingScore;

                return (
                  <tr key={ch.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-6 font-mono-nums text-xs font-semibold text-slate-500 dark:text-slate-400">
                      #{ch.id}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                      {ch.title}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {hasScore ? (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isPass
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isPass ? 'Tuntas' : 'Perlu Latihan'}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Belum dikerjakan</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-nums font-bold text-slate-900 dark:text-white">
                      {hasScore ? score : '-'}
                    </td>
                    <td className="py-3 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onStartQuiz(ch.id)}
                        className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        {hasScore ? 'Kerjakan Ulang' : 'Mulai Kuis'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
