import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, GraduationCap, KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import { api } from '../services/api';
import type { AuthSession, AuthStatusResponse } from '../types';

interface LoginPortalProps {
  authStatus: AuthStatusResponse;
  schoolName?: string;
  allowStudentRegistration?: boolean;
  onAuthenticated: (session: AuthSession) => void;
  onRefreshData: () => Promise<void>;
}

type RoleTab = 'student' | 'admin';
type StudentMode = 'login' | 'register';

export function LoginPortal({
  authStatus,
  schoolName,
  allowStudentRegistration = true,
  onAuthenticated,
  onRefreshData,
}: LoginPortalProps) {
  const [roleTab, setRoleTab] = useState<RoleTab>('student');
  const [studentMode, setStudentMode] = useState<StudentMode>('login');

  // Student Login state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showStudentPwd, setShowStudentPwd] = useState(false);

  // Student Register state
  const [regName, setRegName] = useState('');
  const [regKelas, setRegKelas] = useState('6A');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Admin Login state
  const [adminUsername, setAdminUsername] = useState('admin');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPwd, setShowAdminPwd] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRoleSwitch = (next: RoleTab) => {
    setRoleTab(next);
    setError(null);
  };

  const handleStudentLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.loginStudent({
        username: loginUsername,
        password: loginPassword,
      });
      onAuthenticated(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk ke akun peserta didik.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStudentRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.registerStudent({
        name: regName,
        kelas: regKelas,
        username: regUsername,
        password: regPassword,
      });
      await onRefreshData();
      onAuthenticated(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mendaftarkan akun peserta didik.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.loginAdmin({
        username: adminUsername,
        password: adminPassword,
      });
      await onRefreshData();
      onAuthenticated(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Username atau password admin salah.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Domain Context & Learning Overview */}
        <section className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 tracking-wide">
              {schoolName || 'Persiapan TKAD IPA Kelas 6 SD'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight [text-wrap:balance]">
              Belajar Literasi Sains Lebih Terarah dan Terukur
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Akses 34 bab materi inti, video penjelasan, latihan kuis dengan pembahasan lengkap, serta pantauan nilai rapot yang tersinkron langsung dengan Google Sheets.
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Portal Peserta Didik</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Masuk menggunakan username, NIS, atau nama lengkap beserta kata sandi/PIN untuk menyimpan skor kuis dan 20 lencana belajar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Portal Admin / Guru</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Pantau capaian peserta didik, impor data siswa massal, kelola bank soal bergambar, dan sinkronkan database Google Sheets &amp; Drive.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              34 Bab Materi · {authStatus.studentCount} Peserta ·{' '}
              {authStatus.connected ? 'Terhubung Google Sheets' : 'Mode Cache Lokal'}
            </div>
          </div>
        </section>

        {/* Right column: Role Login Card */}
        <section className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Role Switcher */}
            <div
              role="tablist"
              aria-label="Pilih menu masuk"
              className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'student'}
                onClick={() => handleRoleSwitch('student')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleTab === 'student'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Login Peserta Didik
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'admin'}
                onClick={() => handleRoleSwitch('admin')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleTab === 'admin'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Login Admin
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium"
              >
                {error}
              </div>
            )}

            {roleTab === 'student' ? (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {studentMode === 'login' ? 'Masuk Peserta Didik' : 'Daftar Akun Siswa Baru'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {studentMode === 'login'
                        ? 'Gunakan username/NIS atau nama lengkap dan kata sandi/PIN.'
                        : 'Buat akun belajarmu agar nilai dan lencana tersimpan.'}
                    </p>
                  </div>

                  {allowStudentRegistration && (
                    <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setStudentMode('login');
                          setError(null);
                        }}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          studentMode === 'login'
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        Masuk
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStudentMode('register');
                          setError(null);
                        }}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          studentMode === 'register'
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        Daftar Baru
                      </button>
                    </div>
                  )}
                </div>

                {studentMode === 'login' || !allowStudentRegistration ? (
                  <form onSubmit={handleStudentLogin} className="space-y-4">
                    <div>
                      <label
                        htmlFor="student-login-username"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Username / NIS / Nama Lengkap
                      </label>
                      <input
                        id="student-login-username"
                        type="text"
                        required
                        autoComplete="username"
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        placeholder="contoh: rafi.6a"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-login-password"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Kata Sandi / PIN
                      </label>
                      <div className="relative">
                        <input
                          id="student-login-password"
                          type={showStudentPwd ? 'text' : 'password'}
                          required
                          autoComplete="current-password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Masukkan kata sandi atau PIN"
                          className="w-full px-3.5 py-2.5 pr-10 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                        <button
                          type="button"
                          onClick={() => setShowStudentPwd((v) => !v)}
                          aria-label={showStudentPwd ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                          className="absolute right-2.5 top-2.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                          {showStudentPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <KeyRound className="w-4 h-4" />
                      <span>{submitting ? 'Memeriksa...' : 'Masuk ke Kelas'}</span>
                    </button>

                    {allowStudentRegistration ? (
                      <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                        Belum punya akun?{' '}
                        <button
                          type="button"
                          onClick={() => {
                            setStudentMode('register');
                            setError(null);
                          }}
                          className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                        >
                          Daftar Siswa Baru
                        </button>
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                        Hubungi guru/admin untuk mendapatkan akun peserta didik.
                      </p>
                    )}
                  </form>
                ) : (
                  <form onSubmit={handleStudentRegister} className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="student-reg-name"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="student-reg-name"
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="contoh: Rafi Ahmad"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="student-reg-kelas"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          Kelas
                        </label>
                        <select
                          id="student-reg-kelas"
                          value={regKelas}
                          onChange={(e) => setRegKelas(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        >
                          <option value="6A">6A</option>
                          <option value="6B">6B</option>
                          <option value="6C">6C</option>
                          <option value="6D">6D</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="student-reg-username"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Username / NIS
                      </label>
                      <input
                        id="student-reg-username"
                        type="text"
                        required
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        placeholder="huruf kecil/angka, contoh: rafi6a"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="student-reg-password"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Buat Kata Sandi / PIN (minimal 4 karakter)
                      </label>
                      <input
                        id="student-reg-password"
                        type="password"
                        required
                        minLength={4}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Buat kata sandi"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>{submitting ? 'Mendaftarkan...' : 'Daftar dan Mulai Belajar'}</span>
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Masuk Panel Admin / Guru
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Masukkan username dan kata sandi akun admin yang terdaftar di Google Sheets.
                </p>

                <form onSubmit={handleAdminSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="admin-username-input"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Username Admin
                    </label>
                    <input
                      id="admin-username-input"
                      type="text"
                      required
                      autoComplete="username"
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      placeholder="contoh: admin"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-password-input"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Kata Sandi Admin
                    </label>
                    <div className="relative">
                      <input
                        id="admin-password-input"
                        type={showAdminPwd ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Masukkan kata sandi admin"
                        className="w-full px-3.5 py-2.5 pr-10 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAdminPwd((v) => !v)}
                        aria-label={showAdminPwd ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                        className="absolute right-2.5 top-2.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showAdminPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{submitting ? 'Memeriksa...' : 'Masuk sebagai Admin'}</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
