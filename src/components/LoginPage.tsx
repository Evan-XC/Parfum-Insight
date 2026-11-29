import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, UserPlus, LogIn } from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { SafeImage } from '@/src/components/SafeImage';
import { ASSET_IMAGES } from '@/src/data/simulationData';
import { UserAccount } from '@/src/types/research';

interface LoginPageProps {
  onLoginSuccess: (user: UserAccount) => void;
}

const ACCOUNTS_STORAGE_KEY = 'perfume_insight_registered_accounts_v1';

interface StoredAccount extends UserAccount {
  password: string;
}

function getStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserAccount['role']>('Peneliti');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMessage('Masukkan alamat email yang valid.');
      return;
    }
    if (password.trim().length < 6) {
      setErrorMessage('Kata sandi minimal terdiri dari 6 karakter.');
      return;
    }

    const accounts = getStoredAccounts();

    if (mode === 'register') {
      const trimmedName = name.trim();
      if (trimmedName.length < 2) {
        setErrorMessage('Masukkan nama lengkap Anda minimal 2 karakter.');
        return;
      }
      const existing = accounts.find((acc) => acc.email.toLowerCase() === trimmedEmail);
      if (existing) {
        setErrorMessage('Email ini sudah terdaftar. Silakan masuk dengan akun Anda.');
        return;
      }

      const newAccount: StoredAccount = {
        id: `usr-${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
        role,
        password,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([...accounts, newAccount]));
      const { password: _pwd, ...publicUser } = newAccount;
      onLoginSuccess(publicUser);
      return;
    }

    // Mode Login
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === trimmedEmail && acc.password === password
    );
    if (matched) {
      const { password: _pwd, ...publicUser } = matched;
      onLoginSuccess(publicUser);
      return;
    }

    // Allow demo credentials or quick researcher sign-in if email matches demo
    if (trimmedEmail === 'peneliti@perfumeinsight.id' && password === 'lavender2026') {
      onLoginSuccess({
        id: 'demo-researcher',
        name: 'Nadya Kusuma',
        email: 'peneliti@perfumeinsight.id',
        role: 'Peneliti',
        createdAt: new Date().toISOString(),
      });
      return;
    }

    // If user didn't register yet in this browser, let's offer clear feedback
    const emailExists = accounts.some((acc) => acc.email.toLowerCase() === trimmedEmail);
    if (emailExists) {
      setErrorMessage('Kata sandi tidak sesuai. Silakan periksa kembali.');
    } else {
      setErrorMessage(
        'Akun belum terdaftar di perangkat ini. Klik "Daftar Akun" untuk membuat akun baru atau gunakan akses demo di bawah.'
      );
    }
  };

  const handleDemoLogin = () => {
    setErrorMessage(null);
    onLoginSuccess({
      id: 'demo-researcher',
      name: 'Nadya Kusuma',
      email: 'peneliti@perfumeinsight.id',
      role: 'Peneliti',
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen bg-[#FCFBFF] text-[#121116] flex flex-col lg:flex-row">
      {/* Left Column: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-20 bg-white">
        <div className="flex items-center justify-between gap-4">
          <BrandLogo size="md" />
          <span className="text-xs text-[#6B6480] font-medium whitespace-nowrap">
            Platform Riset Wewangian
          </span>
        </div>

        <div className="w-full max-w-md mx-auto my-10 lg:my-auto">
          <div className="mb-7">
            <p className="text-xs font-medium text-[#6D4FC2] mb-2">
              Studi Pengaruh Influencer YouTube
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121116] text-balance">
              {mode === 'login' ? 'Masuk ke Perfume Insight' : 'Daftar Akun Peneliti'}
            </h1>
            <p className="mt-2.5 text-sm text-[#5E5870] leading-relaxed">
              Analisis Pengaruh Kredibilitas Influencer Setiawan Ade terhadap Minat Beli Parfum di YouTube.
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div
            role="tablist"
            aria-label="Pilih mode autentikasi"
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F3EEFA] mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => {
                setMode('login');
                setErrorMessage(null);
                setInfoMessage(null);
              }}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-white text-[#121116] shadow-sm'
                  : 'text-[#5E5870] hover:text-[#121116]'
              }`}
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              Masuk
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => {
                setMode('register');
                setErrorMessage(null);
                setInfoMessage(null);
              }}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-white text-[#121116] shadow-sm'
                  : 'text-[#5E5870] hover:text-[#121116]'
              }`}
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              Daftar Akun
            </button>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800 leading-relaxed"
            >
              {errorMessage}
            </div>
          )}

          {infoMessage && (
            <div className="mb-5 rounded-xl border border-[#DDD2F7] bg-[#F5F2FB] px-4 py-3 text-xs text-[#4C3A7A]">
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-semibold text-[#2E293D] mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Nadya Kusuma"
                  className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-4 py-2.5 text-sm text-[#121116] placeholder:text-[#9890AB] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40 focus:border-[#7C5CBF] transition-colors"
                  required
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-[#2E293D] mb-1.5"
              >
                Alamat Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-4 py-2.5 text-sm text-[#121116] placeholder:text-[#9890AB] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40 focus:border-[#7C5CBF] transition-colors"
                required
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#2E293D] mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] pl-4 pr-11 py-2.5 text-sm text-[#121116] placeholder:text-[#9890AB] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40 focus:border-[#7C5CBF] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6B6480] hover:text-[#121116] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-role"
                  className="block text-xs font-semibold text-[#2E293D] mb-1.5"
                >
                  Peran Pengguna
                </label>
                <select
                  id="auth-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserAccount['role'])}
                  className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-4 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40 focus:border-[#7C5CBF]"
                >
                  <option value="Peneliti">Peneliti</option>
                  <option value="Mahasiswa Riset">Mahasiswa Riset</option>
                  <option value="Responden">Responden</option>
                </select>
              </div>
            )}

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#121116] hover:bg-[#26242E] text-white font-semibold text-sm py-3 px-5 transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF] focus-visible:ring-offset-2"
              >
                <span>{mode === 'login' ? 'Masuk' : 'Daftar Akun'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full rounded-xl border border-[#DDD2F7] bg-[#F6F3FC] hover:bg-[#EDE6FA] text-[#3E2C73] font-medium text-sm py-2.5 px-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF]"
              >
                Masuk Cepat dengan Akun Demo Peneliti
              </button>
            </div>
          </form>

          <p className="mt-5 text-xs text-[#736B88] leading-relaxed">
            Mode demonstrasi menyimpan data akun dan jawaban kuesioner secara lokal di peramban Anda untuk keperluan simulasi riset.
          </p>
        </div>

        <p className="text-xs text-[#857D99]">
          Perfume Insight · Studi Kredibilitas Influencer YouTube
        </p>
      </div>

      {/* Right Column: Editorial Fragrance Visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F3EEFA] p-10 xl:p-14 flex-col justify-between relative overflow-hidden">
        <div className="max-w-lg">
          <p className="text-xs font-semibold text-[#5E44A8] mb-2">
            Kerangka Analisis Riset
          </p>
          <h2 className="text-2xl xl:text-3xl font-bold text-[#121116] tracking-tight text-balance">
            Mengukur bagaimana kepercayaan audiens membentuk keputusan pembelian wewangian.
          </h2>
        </div>

        <div className="my-8 rounded-2xl overflow-hidden shadow-[0_20px_50px_-15px_rgba(74,47,145,0.18)] border border-white/70 bg-white">
          <SafeImage
            src={ASSET_IMAGES.heroStudio}
            alt="Meja studio parfum minimalis dengan botol kaca lavender"
            className="w-full aspect-video object-cover"
          />
          <div className="p-6 bg-white flex items-center justify-between gap-6">
            <div>
              <p className="text-xs text-[#6B6480]">Subjek Penelitian Utama</p>
              <p className="text-base font-bold text-[#121116] mt-0.5">
                Setiawan Ade · YouTube Fragrance Reviewer
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-[#6B6480]">Dimensi Uji</p>
              <p className="text-sm font-semibold text-[#5E44A8] font-mono-num">
                4 Kredibilitas × 4 Minat Beli
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-[#E2D8F5] pt-6">
          <div>
            <p className="text-xs text-[#6B6480]">Indikator Kredibilitas</p>
            <p className="text-sm font-semibold text-[#121116] mt-1">
              Expertise, Trust, Attractiveness, Likeability
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B6480]">Skala Pengukuran</p>
            <p className="text-sm font-semibold text-[#121116] mt-1">
              Skala Likert 1–5 Interaktif
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B6480]">Output Analisis</p>
            <p className="text-sm font-semibold text-[#121116] mt-1">
              Korelasi & Regresi Linier Simulasi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
