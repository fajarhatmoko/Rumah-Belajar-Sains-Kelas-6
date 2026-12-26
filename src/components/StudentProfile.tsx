import { useEffect, useState, type FormEvent } from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  History,
  Save,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import { masterChapters } from '../data/curriculum';
import type { AuthSession, StudentProgress } from '../types';
import { computeStudentStats } from '../utils/learningLogic';
import { formatSchoolName, validateSchoolName } from '../utils/multiSchool';

interface StudentProfileProps {
  session: AuthSession;
  progress: StudentProgress;
  existingSchools?: string[];
  onUpdateSchool: (nextSchoolName: string) => Promise<void>;
}

export function StudentProfile({
  session,
  progress,
  existingSchools = [],
  onUpdateSchool,
}: StudentProfileProps) {
  const currentSchool = formatSchoolName(session.user.schoolName || progress.schoolName);
  const [schoolInput, setSchoolInput] = useState(currentSchool);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setSchoolInput(currentSchool);
  }, [currentSchool]);

  const stats = computeStudentStats(progress, masterChapters.length);
  const history = progress.schoolHistory ?? [];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (session.isGuestPreview) {
      setError('Mode pratinjau tidak dapat menyimpan perubahan profil sekolah.');
      return;
    }

    const check = validateSchoolName(schoolInput);
    if (!check.valid) {
      setError(check.error);
      return;
    }

    setSaving(true);
    try {
      await onUpdateSchool(check.normalized);
      setSchoolInput(check.normalized);
      setSuccessMsg(
        `Nama sekolah berhasil diperbarui menjadi "${check.normalized}". Seluruh nilai kuis, poin XP, dan progres belajar tetap tersimpan.`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memperbarui nama sekolah.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
          Profil Peserta Didik
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Kelola identitas sekolah Anda. Perubahan nama sekolah tetap menjaga nilai, poin XP, lencana, dan riwayat kuis Anda.
        </p>
      </div>

      {/* Identity + Protected Progress Summary Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {session.user.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                @{session.user.username} · Kelas {session.user.kelas ?? '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Building2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>{currentSchool || 'Sekolah belum diisi'}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Total Poin XP
            </div>
            <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
              {progress.xp}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Bab Tuntas
            </div>
            <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
              {stats.doneCount} / {masterChapters.length}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Star className="w-3 h-3 text-amber-500" />
              <span>Rata-Rata Nilai</span>
            </div>
            <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
              {stats.avgScore}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Award className="w-3 h-3 text-emerald-500" />
              <span>Lencana</span>
            </div>
            <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
              {progress.badgesUnlocked.length}
            </div>
          </div>
        </div>
      </section>

      {/* Edit School Form */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <Building2 className="w-5 h-5 text-sky-600 dark:text-sky-400 mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Ubah Nama Sekolah
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Pastikan penulisan nama sekolah sesuai dengan nama sekolah resmi tempat Anda belajar.
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium"
          >
            {error}
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-start gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="student-profile-school"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Nama Sekolah <span className="text-rose-500">*</span>
            </label>
            <input
              id="student-profile-school"
              type="text"
              required
              minLength={3}
              list="student-profile-schools-list"
              value={schoolInput}
              onChange={(e) => {
                setSchoolInput(e.target.value);
                setError(null);
                setSuccessMsg(null);
              }}
              placeholder="contoh: SDN 1 Sleman"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {existingSchools.length > 0 && (
              <datalist id="student-profile-schools-list">
                {existingSchools.map((sch) => (
                  <option key={sch} value={sch} />
                ))}
              </datalist>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Nilai kuis, XP, dan riwayat belajar tidak akan berubah.</span>
            </div>

            <button
              type="submit"
              disabled={saving || session.isGuestPreview}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* School Change History */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Riwayat Perubahan Nama Sekolah
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {history.length} perubahan
          </span>
        </div>

        {history.length === 0 ? (
          <div className="p-6 text-xs text-slate-500 dark:text-slate-400">
            Belum ada perubahan nama sekolah yang tercatat.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {history.map((item) => (
              <div
                key={item.id}
                className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="text-slate-500 dark:text-slate-400">
                    {item.previousSchool || 'Belum Diisi'}
                  </span>
                  <span className="mx-2 text-slate-400">&rarr;</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {item.newSchool}
                  </span>
                </div>
                <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {new Date(item.changedAt).toLocaleString('id-ID')}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
