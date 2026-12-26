import { useState, type FormEvent } from 'react';
import {
  Building2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { api } from '../services/api';
import type { AuthSession, AuthStatusResponse } from '../types';

const SITE_LOGO_URL =
  '/assets/aistudio/media-generation-logo-rbs-opsi-d-perisai-atom-0-11a00fd6-f698-4278-902e-c0f997b381c0_8c13d667.webp';

interface LoginPortalProps {
  authStatus: AuthStatusResponse;
  schoolName?: string;
  existingSchools?: string[];
  allowStudentRegistration?: boolean;
  onAuthenticated: (session: AuthSession) => void;
  onRefreshData: () => Promise<void>;
}

type RoleTab = 'student' | 'guru' | 'admin_master';
type StudentMode = 'login' | 'register';

export function LoginPortal({
  authStatus,
  schoolName,
  existingSchools = [],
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
  const [regSchoolName, setRegSchoolName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Teacher (Guru) Login state
  const [teacherUsername, setTeacherUsername] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [showTeacherPwd, setShowTeacherPwd] = useState(false);

  // Master Admin Login state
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
        schoolName: regSchoolName,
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

  const handleTeacherSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.loginTeacher({
        username: teacherUsername,
        password: teacherPassword,
      });
      await onRefreshData();
      onAuthenticated(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Username atau kata sandi Guru salah.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const session = await api.loginMasterAdmin({
        username: adminUsername,
        password: adminPassword,
      });
      await onRefreshData();
      onAuthenticated(session);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Username atau kata sandi Admin Master salah.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Domain Context & Role Overview */}
        <section className="lg:col-span-6 flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-3.5 mb-4">
              <img
                src={SITE_LOGO_URL}
                alt="Logo Rumah Belajar Sains"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover shrink-0 shadow-sm ring-1 ring-slate-900/10 dark:ring-white/15 bg-[#041443]"
              />
              <div>
                <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 tracking-wide">
                  {schoolName || 'Rumah Belajar Sains Kelas 6'}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  Platform Literasi Sains Multi-Sekolah
                </p>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight [text-wrap:balance]">
              Belajar Literasi Sains Lebih Terarah dan Terukur
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              Akses 24 bab materi inti, video penjelasan, latihan kuis dengan pembahasan lengkap, serta pantauan rapot belajar sesuai sekolah masing-masing.
            </p>

            <div className="mt-7 space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Peserta Didik
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Daftar dengan menyertakan nama sekolah, pelajari 24 bab materi, kerjakan paket ujian TKAD, dan kumpulkan poin XP serta lencana.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Guru Sekolah
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Pantau nilai, progres belajar, dan akun peserta didik khusus di sekolah yang Anda ampu, serta kelola bank soal pembelajaran.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                    Admin Master
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                    Kelola seluruh sekolah terdaftar, akun guru dan siswa lintas sekolah, riwayat perpindahan sekolah, serta pengaturan sistem.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              24 Bab Materi · 5 Paket TKAD · {authStatus.studentCount} Peserta Didik
              {authStatus.schoolCount && authStatus.schoolCount > 0
                ? ` · ${authStatus.schoolCount} Sekolah`
                : ''}
            </div>
          </div>
        </section>

        {/* Right column: Role Login Card */}
        <section className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* 3-Role Switcher */}
            <div
              role="tablist"
              aria-label="Pilih peran masuk"
              className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'student'}
                onClick={() => handleRoleSwitch('student')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleTab === 'student'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Peserta Didik
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'guru'}
                onClick={() => handleRoleSwitch('guru')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleTab === 'guru'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Guru
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={roleTab === 'admin_master'}
                onClick={() => handleRoleSwitch('admin_master')}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  roleTab === 'admin_master'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Admin Master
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

            {roleTab === 'student' && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {studentMode === 'login' ? 'Masuk Peserta Didik' : 'Daftar Akun Siswa Baru'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {studentMode === 'login'
                        ? 'Gunakan username/NIS atau nama lengkap dan kata sandi/PIN.'
                        : 'Lengkapi data diri dan nama sekolah agar rapot tersimpan rapi.'}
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
                        Hubungi guru atau admin sekolah untuk mendapatkan akun peserta didik.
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
                        htmlFor="student-reg-school"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Nama Sekolah <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                        <input
                          id="student-reg-school"
                          type="text"
                          required
                          minLength={3}
                          list="registered-schools-list"
                          value={regSchoolName}
                          onChange={(e) => setRegSchoolName(e.target.value)}
                          placeholder="contoh: SDN 1 Sleman"
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                        {existingSchools.length > 0 && (
                          <datalist id="registered-schools-list">
                            {existingSchools.map((sch) => (
                              <option key={sch} value={sch} />
                            ))}
                          </datalist>
                        )}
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
            )}

            {roleTab === 'guru' && (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Masuk Portal Guru Sekolah
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Masuk menggunakan akun Guru untuk memantau progres peserta didik dan mengelola soal pada sekolah Anda.
                </p>

                <form onSubmit={handleTeacherSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="teacher-username-input"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Username Guru
                    </label>
                    <input
                      id="teacher-username-input"
                      type="text"
                      required
                      autoComplete="username"
                      value={teacherUsername}
                      onChange={(e) => setTeacherUsername(e.target.value)}
                      placeholder="contoh: guru.sdn1sleman"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="teacher-password-input"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Kata Sandi Guru
                    </label>
                    <div className="relative">
                      <input
                        id="teacher-password-input"
                        type={showTeacherPwd ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={teacherPassword}
                        onChange={(e) => setTeacherPassword(e.target.value)}
                        placeholder="Masukkan kata sandi akun Guru"
                        className="w-full px-3.5 py-2.5 pr-10 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowTeacherPwd((v) => !v)}
                        aria-label={showTeacherPwd ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                        className="absolute right-2.5 top-2.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showTeacherPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>{submitting ? 'Memeriksa...' : 'Masuk sebagai Guru'}</span>
                  </button>
                </form>
              </div>
            )}

            {roleTab === 'admin_master' && (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Masuk Panel Admin Master
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Akses penuh pengelolaan lintas sekolah, akun Guru, peserta didik, serta pengaturan database sistem.
                </p>

                <form onSubmit={handleAdminSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="admin-username-input"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Username Admin Master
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
                      Kata Sandi Admin Master
                    </label>
                    <div className="relative">
                      <input
                        id="admin-password-input"
                        type={showAdminPwd ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Masukkan kata sandi Admin Master"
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
                    <span>{submitting ? 'Memeriksa...' : 'Masuk sebagai Admin Master'}</span>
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
