import { History, Settings } from 'lucide-react';
import type { AppView } from '../../types/app';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const navButtonClass = (active: boolean) =>
    `p-2 rounded-full transition-colors cursor-pointer ${
      active
        ? 'text-cinema-gold bg-cinema-surface'
        : 'text-cinema-muted hover:text-cinema-text hover:bg-cinema-surface/60'
    }`;

  return (
    <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.28em] uppercase text-cinema-gold hover:text-cinema-gold-hover transition-colors cursor-pointer"
        aria-label="ONEFILM Home"
      >
        <img src="/favicon.svg" alt="" className="w-5 h-5" />
        <span>ONEFILM</span>
      </button>

      <nav className="flex items-center gap-2" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => onNavigate(currentView === 'history' ? 'home' : 'history')}
          className={navButtonClass(currentView === 'history')}
          aria-label="Watch History"
          title="Watch History"
        >
          <History className="w-4 h-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={() => onNavigate(currentView === 'settings' ? 'home' : 'settings')}
          className={navButtonClass(currentView === 'settings')}
          aria-label="Preferences"
          title="Preferences"
        >
          <Settings className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </nav>
    </header>
  );
}
