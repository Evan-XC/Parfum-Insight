import React, { useState } from 'react';
import { Save, RotateCcw, LogOut, Check } from 'lucide-react';
import { UserAccount } from '@/src/types/research';

interface SettingsPageProps {
  user: UserAccount;
  userSubmissionsCount: number;
  onUpdateUser: (updated: UserAccount) => void;
  onResetSimulation: () => void;
  onLogout: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  user,
  userSubmissionsCount,
  onUpdateUser,
  onResetSimulation,
  onLogout,
}) => {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState<UserAccount['role']>(user.role);
  const [savedNotice, setSavedNotice] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onUpdateUser({ ...user, name: trimmed, role });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleResetData = () => {
    onResetSimulation();
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <p className="text-xs font-semibold text-[#6D4FC2] mb-1">Preferensi & Akun</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#121116] tracking-tight">
          Pengaturan Aplikasi
        </h1>
        <p className="text-sm text-[#5E5870] mt-1">
          Kelola identitas peneliti Anda dan atur ulang data simulasi kuesioner.
        </p>
      </div>

      {/* Account Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-5"
      >
        <div className="pb-4 border-b border-[#F1ECFA]">
          <h2 className="text-base font-bold text-[#121116]">Informasi Akun Aktif</h2>
          <p className="text-xs text-[#6B6480] mt-0.5">Email terdaftar: {user.email}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-name" className="block text-xs font-semibold text-[#2E293D] mb-1.5">
              Nama Tampilan
            </label>
            <input
              id="set-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-4 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40"
              required
            />
          </div>

          <div>
            <label htmlFor="set-role" className="block text-xs font-semibold text-[#2E293D] mb-1.5">
              Peran dalam Studi
            </label>
            <select
              id="set-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserAccount['role'])}
              className="w-full rounded-xl border border-[#E2DAF2] bg-[#FCFBFF] px-4 py-2.5 text-sm text-[#121116] focus:outline-none focus:ring-2 focus:ring-[#8B6FD9]/40"
            >
              <option value="Peneliti">Peneliti</option>
              <option value="Mahasiswa Riset">Mahasiswa Riset</option>
              <option value="Responden">Responden</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {savedNotice ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E44A8]">
              <Check className="w-4 h-4" aria-hidden="true" />
              Perubahan profil berhasil disimpan.
            </span>
          ) : (
            <span className="text-xs text-[#78708C]">
              Nama akan ditampilkan pada sapaan halaman Beranda.
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#121116] hover:bg-[#26242E] text-white text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </form>

      {/* Dataset Management */}
      <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 space-y-4">
        <div className="pb-4 border-b border-[#F1ECFA]">
          <h2 className="text-base font-bold text-[#121116]">Pengelolaan Data Simulasi</h2>
          <p className="text-xs text-[#6B6480] mt-0.5">
            Saat ini terdapat 24 responden simulasi awal dan {userSubmissionsCount} jawaban baru dari kuesioner Anda.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-[#554F68] leading-relaxed max-w-md">
            Anda dapat mengembalikan dataset ke kondisi simulasi awal kapan saja jika ingin mengulang demonstrasi pengisian kuesioner.
          </div>

          <button
            type="button"
            onClick={handleResetData}
            disabled={userSubmissionsCount === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDD2F7] bg-[#F7F4FC] hover:bg-[#EDE6FA] disabled:opacity-50 disabled:cursor-not-allowed text-[#352663] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Data Simulasi</span>
          </button>
        </div>

        {resetNotice && (
          <p className="text-xs font-semibold text-[#5E44A8]">
            Dataset berhasil dikembalikan ke 24 responden simulasi awal.
          </p>
        )}
      </section>

      {/* Session Action */}
      <section className="bg-white rounded-2xl border border-[#ECE6F8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#121116]">Sesi Pengguna</h2>
          <p className="text-xs text-[#6B6480] mt-0.5">
            Keluar dari sesi saat ini untuk kembali ke halaman Login Perfume Insight.
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E2DAF2] hover:bg-[#FAF8FE] text-[#121116] text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Keluar Akun</span>
        </button>
      </section>
    </div>
  );
};
