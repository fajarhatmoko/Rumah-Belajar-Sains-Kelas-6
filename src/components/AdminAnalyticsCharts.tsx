import { useMemo, useState } from 'react';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { QuizResultRecord, StudentSummary } from '../types';
import {
  computeGraduationStats,
  computeScoreDistribution,
  getAvailableClasses,
  type GraduationSlice,
  type ScoreBucket,
  type ScoreDistributionSource,
} from '../utils/adminAnalytics';
import { getAvailableSchools, isSameSchool } from '../utils/multiSchool';

interface AdminAnalyticsChartsProps {
  students: StudentSummary[];
  quizResults: QuizResultRecord[];
  passingScore: number;
  theme: 'light' | 'dark';
  showSchoolFilter?: boolean;
}

interface GraduationTooltipProps {
  active?: boolean;
  payload?: Array<{ payload?: GraduationSlice }>;
}

function GraduationTooltip({ active, payload }: GraduationTooltipProps) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-lg text-xs">
      <div className="font-bold text-slate-900 dark:text-white">{item.label}</div>
      <div className="mt-0.5 text-slate-600 dark:text-slate-300 tabular-nums">
        {item.count} siswa ({item.pct}%)
      </div>
    </div>
  );
}

interface ScoreTooltipProps {
  active?: boolean;
  payload?: Array<{ payload?: ScoreBucket }>;
  unitLabel: string;
}

function ScoreTooltip({ active, payload, unitLabel }: ScoreTooltipProps) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-lg text-xs">
      <div className="font-bold text-slate-900 dark:text-white tabular-nums">
        Rentang Nilai {item.range}
      </div>
      <div className="mt-0.5 text-slate-600 dark:text-slate-300 tabular-nums">
        {item.count} {unitLabel} ({item.pct}%)
      </div>
    </div>
  );
}

export function AdminAnalyticsCharts({
  students,
  quizResults,
  passingScore,
  theme,
  showSchoolFilter = false,
}: AdminAnalyticsChartsProps) {
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [scoreSource, setScoreSource] = useState<ScoreDistributionSource>('student_avg');

  const availableSchools = useMemo(() => getAvailableSchools(students), [students]);

  const effectiveSchool =
    showSchoolFilter &&
    selectedSchool !== 'all' &&
    availableSchools.some((sch) => isSameSchool(sch, selectedSchool))
      ? selectedSchool
      : 'all';

  const schoolScopedStudents = useMemo(() => {
    if (!showSchoolFilter || effectiveSchool === 'all') return students;
    return students.filter((s) => isSameSchool(s.schoolName, effectiveSchool));
  }, [students, showSchoolFilter, effectiveSchool]);

  const schoolScopedResults = useMemo(() => {
    if (!showSchoolFilter || effectiveSchool === 'all') return quizResults;
    const allowedIds = new Set(schoolScopedStudents.map((s) => s.id));
    const allowedUsernames = new Set(schoolScopedStudents.map((s) => s.username.toLowerCase()));
    return quizResults.filter(
      (qr) =>
        isSameSchool(qr.schoolName, effectiveSchool) ||
        allowedIds.has(qr.studentId) ||
        allowedUsernames.has(qr.username.toLowerCase())
    );
  }, [quizResults, schoolScopedStudents, showSchoolFilter, effectiveSchool]);

  const availableClasses = useMemo(
    () => getAvailableClasses(schoolScopedStudents),
    [schoolScopedStudents]
  );

  const effectiveClass =
    selectedClass !== 'all' && !availableClasses.includes(selectedClass)
      ? 'all'
      : selectedClass;

  const graduation = useMemo(
    () => computeGraduationStats(schoolScopedStudents, passingScore, effectiveClass),
    [schoolScopedStudents, passingScore, effectiveClass]
  );

  const distribution = useMemo(
    () =>
      computeScoreDistribution(
        schoolScopedStudents,
        schoolScopedResults,
        passingScore,
        effectiveClass,
        scoreSource
      ),
    [schoolScopedStudents, schoolScopedResults, passingScore, effectiveClass, scoreSource]
  );

  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#1e293b' : '#e2e8f0';
  const nonZeroSlices = graduation.slices.filter((s) => s.count > 0);

  const unitLabel =
    scoreSource === 'student_avg'
      ? 'siswa'
      : distribution.usedFallbackScores
        ? 'skor tersimpan'
        : 'pengerjaan kuis';

  return (
    <section
      aria-label="Visualisasi Statistik Kelulusan dan Sebaran Nilai"
      className="space-y-4"
    >
      {/* Section Header & School / Class Scope Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Visualisasi Capaian &amp; Sebaran Nilai
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            Standar KKM {passingScore} ·{' '}
            {effectiveSchool === 'all' ? 'Semua sekolah' : effectiveSchool} ·{' '}
            {effectiveClass === 'all'
              ? `Semua kelas (${graduation.totalStudents} siswa)`
              : `Kelas ${effectiveClass} (${graduation.totalStudents} siswa)`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showSchoolFilter && availableSchools.length > 0 && (
            <div className="flex items-center gap-2">
              <label
                htmlFor="analytics-school-filter"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Sekolah:
              </label>
              <select
                id="analytics-school-filter"
                value={effectiveSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 max-w-[200px]"
              >
                <option value="all">Semua Sekolah</option>
                {availableSchools.map((sch) => (
                  <option key={sch} value={sch}>
                    {sch}
                  </option>
                ))}
              </select>
            </div>
          )}

          {availableClasses.length > 0 && (
            <div className="flex items-center gap-2">
              <label
                htmlFor="analytics-class-filter"
                className="text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                Kelas:
              </label>
              <select
                id="analytics-class-filter"
                value={effectiveClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="all">Semua Kelas</option>
                {availableClasses.map((kelas) => (
                  <option key={kelas} value={kelas}>
                    Kelas {kelas}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Chart 1: Statistik Kelulusan Siswa */}
        <div
          data-testid="graduation-chart-card"
          className="xl:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Statistik Kelulusan Siswa
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {graduation.evaluatedCount} dari {graduation.totalStudents} siswa sudah memiliki nilai
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <PieChartIcon className="w-4 h-4" />
            </div>
          </div>

          {graduation.totalStudents === 0 ? (
            <div className="py-14 text-center text-xs text-slate-500 dark:text-slate-400">
              Belum ada data siswa untuk menampilkan statistik kelulusan.
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="relative h-[220px] w-full">
                {nonZeroSlices.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={nonZeroSlices}
                        dataKey="count"
                        nameKey="label"
                        cx="50%"
                        cy="50%"
                        innerRadius={58}
                        outerRadius={86}
                        paddingAngle={nonZeroSlices.length > 1 ? 2 : 0}
                        stroke="none"
                        isAnimationActive={false}
                      >
                        {nonZeroSlices.map((slice) => (
                          <Cell
                            key={slice.key}
                            fill={
                              slice.key === 'belum_mulai' && isDark
                                ? '#475569'
                                : slice.color
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<GraduationTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : null}

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                    {graduation.evaluatedCount > 0 ? `${graduation.passRate}%` : '0%'}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {graduation.evaluatedCount > 0 ? 'Lulus KKM' : 'Belum Ada Nilai'}
                  </span>
                </div>
              </div>

              {/* Explicit Status Breakdown */}
              <div className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800">
                {graduation.slices.map((slice) => (
                  <div
                    key={slice.key}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{
                          backgroundColor:
                            slice.key === 'belum_mulai' && isDark ? '#475569' : slice.color,
                        }}
                      />
                      <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                        {slice.label}
                      </span>
                    </div>
                    <div className="font-bold text-slate-900 dark:text-white tabular-nums shrink-0">
                      {slice.count} siswa{' '}
                      <span className="font-medium text-slate-500 dark:text-slate-400">
                        ({slice.pct}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Per-Class Summary when viewing all classes and multiple classes exist */}
              {effectiveClass === 'all' && graduation.byClass.length > 1 && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Kelulusan per Kelas
                  </div>
                  <div className="space-y-2">
                    {graduation.byClass.map((cls) => (
                      <div key={cls.kelas} className="space-y-1">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            Kelas {cls.kelas}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {cls.lulus}/{cls.evaluated || cls.total} lulus ({cls.passRate}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${cls.passRate}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Chart 2: Sebaran Nilai Kuis Literasi Sains */}
        <div
          data-testid="score-distribution-chart-card"
          className="xl:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Sebaran Nilai Kuis Literasi Sains
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {scoreSource === 'student_avg'
                  ? `Distribusi nilai rata-rata dari ${distribution.totalItems} siswa`
                  : distribution.usedFallbackScores
                    ? `Distribusi dari ${distribution.totalItems} skor bab & ujian tersimpan`
                    : `Distribusi dari ${distribution.totalItems} riwayat pengerjaan kuis`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Sumber data sebaran nilai"
                className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setScoreSource('student_avg')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    scoreSource === 'student_avg'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Rata-Rata Siswa
                </button>
                <button
                  type="button"
                  onClick={() => setScoreSource('quiz_attempts')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    scoreSource === 'quiz_attempts'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Semua Skor Kuis
                </button>
              </div>
              <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 hidden sm:flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
            </div>
          </div>

          {distribution.totalItems === 0 ? (
            <div className="py-16 text-center text-xs text-slate-500 dark:text-slate-400">
              Belum ada nilai kuis atau ujian yang masuk untuk rentang ini.
            </div>
          ) : (
            <div className="mt-5 flex-1 flex flex-col justify-between gap-4">
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={distribution.buckets}
                    margin={{ top: 10, right: 8, left: -20, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke={gridColor}
                    />
                    <XAxis
                      dataKey="range"
                      interval={0}
                      tick={{ fill: axisColor, fontSize: 11 }}
                      axisLine={{ stroke: gridColor }}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: axisColor, fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{
                        fill: isDark
                          ? 'rgba(148, 163, 184, 0.08)'
                          : 'rgba(148, 163, 184, 0.14)',
                      }}
                      content={<ScoreTooltip unitLabel={unitLabel} />}
                    />
                    <Bar
                      dataKey="count"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                      isAnimationActive={false}
                    >
                      {distribution.buckets.map((bucket) => {
                        const color =
                          bucket.min >= passingScore
                            ? '#10b981'
                            : bucket.max >= passingScore
                              ? '#0ea5e9'
                              : '#f59e0b';
                        return <Cell key={bucket.range} fill={color} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Legend + Summary Strip */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                    <span>Mencapai KKM (≥ {passingScore})</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-amber-500" />
                    <span>Di Bawah KKM (&lt; {passingScore})</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 tabular-nums">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Rata-rata: </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {distribution.averageScore}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Min–Maks: </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {distribution.lowestScore}–{distribution.highestScore}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Tuntas: </span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {distribution.passingCount}/{distribution.totalItems} ({distribution.passingPct}%)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
