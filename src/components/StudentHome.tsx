import { Building2, BookOpen, CheckCircle2, Flag, Play, Star, Trophy } from 'lucide-react';
import { masterChapters } from '../data/curriculum';
import { EXAM_PACKAGES } from '../data/examPackages';
import type { StudentProgress } from '../types';
import {
  computeStudentStats,
  getBestExamScore,
  getCompletedExamCount,
} from '../utils/learningLogic';

interface StudentHomeProps {
  studentName: string;
  studentKelas?: string;
  studentSchool?: string;
  isGuestPreview?: boolean;
  progress: StudentProgress;
  onOpenChapter: (chapterId: number) => void;
  onNavigateTab: (tab: 'materi' | 'progres' | 'prestasi' | 'evaluasi' | 'profil') => void;
}

export function StudentHome({
  studentName,
  studentKelas,
  studentSchool,
  isGuestPreview,
  progress,
  onOpenChapter,
  onNavigateTab,
}: StudentHomeProps) {
  const stats = computeStudentStats(progress, masterChapters.length);
  const completedExamCount = getCompletedExamCount(progress);
  const bestExamScore = getBestExamScore(progress);
  const lastChapter =
    masterChapters.find((c) => c.id === progress.lastStudiedChapter) ?? masterChapters[0];

  return (
    <div className="space-y-6">
      {/* Primary Hero Card */}
      <section className="bg-sky-600 dark:bg-sky-800 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-sky-100 tracking-wide">
            <span>
              {isGuestPreview
                ? 'Mode Pratinjau · Persiapan TKAD Kelas 6'
                : `Peserta Didik${studentKelas ? ` Kelas ${studentKelas}` : ''}`}
            </span>
            {!isGuestPreview && studentSchool && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{studentSchool}</span>
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight [text-wrap:balance]">
            Halo, {studentName}! Ayo Semangat Belajar Sains
          </h1>
          <p className="text-sm text-sky-100 mt-2 leading-relaxed">
            Pelajari {masterChapters.length} bab literasi sains kelas 6 secara bertahap dan uji pemahamanmu lewat kuis interaktif.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenChapter(lastChapter.id)}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm transition-colors whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Lanjutkan Bab {lastChapter.id}: {lastChapter.title}</span>
          </button>
          {!isGuestPreview && (
            <button
              type="button"
              onClick={() => onNavigateTab('profil')}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-700/70 hover:bg-sky-700 text-sky-50 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{studentSchool ? 'Ubah Nama Sekolah' : 'Lengkapi Nama Sekolah'}</span>
            </button>
          )}
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Bab Selesai</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {stats.doneCount}
            <span className="text-sm font-medium text-slate-400"> / {masterChapters.length}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Progres {stats.pct}%
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Rata-Rata Nilai</span>
            <Star className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {stats.avgScore}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Target minimal 70
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Total Poin XP</span>
            <Trophy className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {progress.xp}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Level {stats.level} · {progress.badgesUnlocked.length} Lencana
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Ujian Akhir TKAD</span>
            <Flag className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
            {bestExamScore !== null ? bestExamScore : '-'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {completedExamCount} / {EXAM_PACKAGES.length} Paket Selesai
          </p>
        </div>
      </section>

      {/* Quick Shortcuts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Daftar {masterChapters.length} Bab Materi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Pilih topik IPA kelas 6 mulai dari Pancaindera hingga Gerhana Matahari dan Bulan.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('materi')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>Buka Materi</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Simulasi Ujian TKAD (5 Paket)</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tersedia 5 paket latihan ujian (Sleman Paket 1–4 &amp; Provinsi) dengan soal PG, MCMA, dan Kategori.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('evaluasi')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Flag className="w-4 h-4" />
            <span>Pilih Paket</span>
          </button>
        </div>
      </section>
    </div>
  );
}
