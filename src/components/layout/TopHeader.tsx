import React from 'react';
import { LayoutGrid } from 'lucide-react';
import { clsx } from 'clsx';
import { useGameStore } from '../../store/useGameStore';

export const TopHeader: React.FC = () => {
  const { activeView, showPracticeChooser } = useGameStore();

  return (
    <header className="sticky top-0 z-40 w-full h-14 sm:h-16 bg-[#070908]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 md:px-6 flex items-center justify-between shrink-0">
      {/* Left: Brand Logo */}
      <button
        type="button"
        onClick={showPracticeChooser}
        className="flex items-center gap-2.5 cursor-pointer select-none bg-transparent border-0 p-0 text-left focus:outline-none"
        title="Go to Practice Selection"
      >
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-amber-500 p-0.5 shadow-md shadow-emerald-500/20 flex items-center justify-center shrink-0">
          <div className="w-full h-full bg-[#080c0a] rounded-[10px] flex items-center justify-center">
            <span className="text-emerald-400 font-extrabold text-base sm:text-lg leading-none">⚡</span>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-base md:text-lg tracking-tight bg-gradient-to-r from-emerald-300 via-mint-300 to-amber-300 bg-clip-text text-transparent">
              SpeedMath
            </span>
            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest">
              PRO
            </span>
          </div>
          <p className="hidden sm:block text-[10px] font-semibold text-zinc-500 tracking-wider uppercase">
            Mental Calculation Engine
          </p>
        </div>
      </button>

      {/* Right: Icon-only Practice Chooser Button (no container) */}
      <button
        type="button"
        onClick={showPracticeChooser}
        aria-label="Choose what to practice"
        title="Choose Practice"
        className={clsx(
          'inline-flex items-center justify-center bg-transparent border-0 p-1.5 shadow-none rounded-none focus:outline-none transition-colors cursor-pointer group',
          activeView === 'home'
            ? 'text-emerald-400'
            : 'text-zinc-300 hover:text-emerald-400'
        )}
      >
        <LayoutGrid className="w-5 h-5 transition-transform group-active:scale-95" />
      </button>
    </header>
  );
};
