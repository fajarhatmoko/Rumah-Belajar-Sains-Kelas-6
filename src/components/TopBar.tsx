import { LogOut, Moon, Sun } from 'lucide-react';
import type { UserRole } from '../types';

const SITE_LOGO_URL =
  '/assets/aistudio/media-generation-logo-rbs-opsi-d-perisai-atom-0-11a00fd6-f698-4278-902e-c0f997b381c0_8c13d667.webp';

export interface NavItem {
  id: string;
  label: string;
}

interface TopBarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  role?: UserRole;
  userName?: string;
  navItems?: NavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onLogout?: () => void;
}

export function TopBar({
  theme,
  onToggleTheme,
  role,
  userName,
  navItems = [],
  activeNav,
  onSelectNav,
  onLogout,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <img
            src={SITE_LOGO_URL}
            alt="Logo Rumah Belajar Sains"
            className="w-9 h-9 rounded-lg object-cover shrink-0 shadow-sm ring-1 ring-slate-900/10 dark:ring-white/15 bg-[#041443]"
          />
          <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
            Rumah Belajar Sains
          </span>
        </div>

        {/* Zone 2: Clean single-line navigation links */}
        {navItems.length > 0 && onSelectNav ? (
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400 border-sky-600 dark:border-sky-400'
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="hidden md:block" />
        )}

        {/* Zone 3: Theme toggle & Primary Session Action */}
        <div className="flex items-center gap-3 shrink-0">
          {userName && role && (
            <span className="hidden lg:inline text-xs font-medium text-slate-500 dark:text-slate-400 truncate max-w-[210px]">
              {userName}
            </span>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
