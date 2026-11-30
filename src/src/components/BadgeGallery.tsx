import { useState } from 'react';
import {
  ArrowUp,
  Award,
  BookOpen,
  CheckCircle2,
  Crown,
  Droplets,
  Eye,
  Footprints,
  Gem,
  Globe,
  GraduationCap,
  Leaf,
  Lock,
  Magnet,
  Map,
  Medal,
  Rocket,
  RotateCcw,
  Star,
  Stethoscope,
  Sun,
  Trophy,
  Volume2,
  Zap,
} from 'lucide-react';
import { allBadges } from '../data/curriculum';
import type { BadgeDefinition, StudentProgress } from '../types';

interface BadgeGalleryProps {
  progress: StudentProgress;
  onResetProgress: () => Promise<void>;
}

function BadgeIcon({ iconName }: { iconName: BadgeDefinition['iconName'] }) {
  const cls = 'w-6 h-6';
  switch (iconName) {
    case 'footprints':
      return <Footprints className={cls} />;
    case 'leaf':
      return <Leaf className={cls} />;
    case 'stethoscope':
      return <Stethoscope className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
    case 'star':
      return <Star className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'medal':
      return <Medal className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'map':
      return <Map className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'eye':
      return <Eye className={cls} />;
    case 'magnet':
      return <Magnet className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'volume':
      return <Volume2 className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'graduation':
      return <GraduationCap className={cls} />;
    case 'gem':
      return <Gem className={cls} />;
    case 'arrowUp':
      return <ArrowUp className={cls} />;
    case 'crown':
      return <Crown className={cls} />;
    default:
      return <Award className={cls} />;
  }
}

export function BadgeGallery({ progress, onResetProgress }: BadgeGalleryProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleConfirmReset = async () => {
    setResetting(true);
    try {
      await onResetProgress();
      setConfirmingReset(false);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Koleksi Lencana Prestasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            {progress.badgesUnlocked.length} dari {allBadges.length} lencana telah terbuka.
          </p>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progres</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
            <span className="text-xs font-medium text-rose-700 dark:text-rose-300 px-1">
              Hapus semua nilai &amp; lencana?
            </span>
            <button
              type="button"
              disabled={resetting}
              onClick={handleConfirmReset}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-60"
            >
              {resetting ? 'Menghapus...' : 'Ya, Reset'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700"
            >
              Batal
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {allBadges.map((badge) => {
          const isUnlocked = progress.badgesUnlocked.includes(badge.id);

          return (
            <article
              key={badge.id}
              className={`rounded-2xl border p-5 flex flex-col items-center text-center justify-between gap-3 transition-opacity ${
                isUnlocked
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-800/70 opacity-70'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${
                  isUnlocked
                    ? badge.accent
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                }`}
              >
                <BadgeIcon iconName={badge.iconName} />
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {badge.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{badge.desc}</p>
              </div>

              <div className="text-[11px] font-semibold flex items-center gap-1">
                {isUnlocked ? (
                  <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Terbuka</span>
                  </span>
                ) : (
                  <span className="text-slate-400 dark:text-slate-500 inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>Terkunci</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
