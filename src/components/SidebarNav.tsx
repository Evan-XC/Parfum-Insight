import React, { useState } from 'react';
import {
  Home,
  UserCheck,
  ShieldCheck,
  ShoppingBag,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { PageKey, UserAccount } from '@/src/types/research';

interface NavItem {
  key: PageKey;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'beranda', label: 'Beranda', shortLabel: 'Beranda', icon: Home },
  { key: 'profil', label: 'Profil Influencer', shortLabel: 'Profil', icon: UserCheck },
  { key: 'kredibilitas', label: 'Kredibilitas', shortLabel: 'Kredibilitas', icon: ShieldCheck },
  { key: 'minat-beli', label: 'Minat Beli', shortLabel: 'Minat Beli', icon: ShoppingBag },
  { key: 'kuesioner', label: 'Kuesioner', shortLabel: 'Kuesioner', icon: ClipboardList },
  { key: 'hasil', label: 'Hasil Penelitian', shortLabel: 'Hasil', icon: BarChart3 },
  { key: 'pengaturan', label: 'Pengaturan', shortLabel: 'Atur', icon: Settings },
];

interface SidebarNavProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
  user: UserAccount;
  onLogout: () => void;
  children: React.ReactNode;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activePage,
  onNavigate,
  user,
  onLogout,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.key === activePage) || NAV_ITEMS[0];

  // Primary 5 items for mobile bottom navigation (<= 15% mobile height)
  const mobileBottomKeys: PageKey[] = ['beranda', 'profil', 'kredibilitas', 'kuesioner', 'hasil'];
  const mobileBottomItems = NAV_ITEMS.filter((item) => mobileBottomKeys.includes(item.key));

  const handleNavClick = (page: PageKey) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FCFBFF] text-[#121116] flex flex-col lg:flex-row">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-[#ECE6F8] z-30">
        <div className="px-6 py-5 border-b border-[#F1ECFA]">
          <button
            type="button"
            onClick={() => handleNavClick('beranda')}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CBF] rounded-lg"
          >
            <BrandLogo size="md" />
          </button>
        </div>

        <nav className="flex-1 px-3.5 py-5 space-y-1 overflow-y-auto" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EFE8FC] text-[#121116] font-semibold'
                    : 'text-[#5C5570] hover:bg-[#F7F4FC] hover:text-[#121116]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#6D4FC2]' : 'text-[#837B99]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#F1ECFA] space-y-3">
          <div className="px-2">
            <p className="text-xs font-semibold text-[#121116] truncate">{user.name}</p>
            <p className="text-xs text-[#736B88] truncate">
              {user.role} · {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#5C5570] hover:bg-[#F7F4FC] hover:text-[#121116] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Bar (Clean 3-Zone Header) */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#ECE6F8] px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden">
              <BrandLogo size="sm" showWordmark={false} />
            </div>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#7C7490] whitespace-nowrap">
                Perfume Insight
              </span>
              <span className="hidden sm:inline text-[#C9C0DF]" aria-hidden="true">
                /
              </span>
              <span className="font-display font-semibold text-[#121116] truncate">
                {activeNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {activePage !== 'kuesioner' && (
              <button
                type="button"
                onClick={() => handleNavClick('kuesioner')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121116] hover:bg-[#272530] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Isi Kuesioner</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi lengkap"
              className="lg:hidden p-2 rounded-xl border border-[#E6DDF7] text-[#121116] hover:bg-[#F5F2FB] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8 pb-24 lg:pb-12 max-w-[1220px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Slide-Over Menu for All 7 Pages */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#121116]/40 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#EFEAF9]">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Tutup menu"
                  className="p-2 rounded-lg text-[#5C5570] hover:bg-[#F5F2FB]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 space-y-1" aria-label="Menu Seluler">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleNavClick(item.key)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFE8FC] text-[#121116] font-semibold'
                          : 'text-[#5C5570] hover:bg-[#F7F4FC]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#6D4FC2]' : 'text-[#837B99]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-[#EFEAF9] space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#121116]">{user.name}</p>
                <p className="text-xs text-[#736B88]">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#121116] text-white text-xs font-semibold"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Akun</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (Compact 56px) */}
      <nav
        aria-label="Navigasi Bawah"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#ECE6F8] h-14 px-1 flex items-center justify-around"
      >
        {mobileBottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNavClick(item.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 min-w-[56px] min-h-[44px] rounded-lg transition-colors ${
                isActive ? 'text-[#5E44A8]' : 'text-[#6E6783]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[11px] font-medium whitespace-nowrap">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
