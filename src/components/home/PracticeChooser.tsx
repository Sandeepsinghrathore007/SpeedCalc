import React from 'react';
import {
  Square,
  Box,
  Percent,
  ShieldCheck,
  Binary,
  Grid3X3,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useGridStore } from '../../store/useGridStore';
import { ArithmeticMode, ModuleTab, OperationType } from '../../types';

interface ArithmeticOption {
  id: 'multiplication' | 'addition' | 'subtraction';
  label: string;
  symbol: string;
  op: OperationType;
  subtitle: string;
}

interface PracticeOption {
  id: ModuleTab;
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
}

const ARITHMETIC_OPTIONS: ArithmeticOption[] = [
  {
    id: 'multiplication',
    label: 'Multiplication',
    symbol: '×',
    op: 'multiply',
    subtitle: 'Tables, teens & multi-digit speed',
  },
  {
    id: 'addition',
    label: 'Addition',
    symbol: '+',
    op: 'add',
    subtitle: 'Base jumps & left-to-right sums',
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    symbol: '−',
    op: 'subtract',
    subtitle: '10-complement & fast differences',
  },
];

const POWERS_FRACTIONS_OPTIONS: PracticeOption[] = [
  {
    id: 'squares',
    label: 'Squares & Roots',
    subtitle: 'N² & √X instant recall',
    badge: 'Drill',
    icon: <Square className="w-4 h-4" />,
  },
  {
    id: 'cubes',
    label: 'Cubes & Roots',
    subtitle: 'N³ & ∛X unit-digit law',
    badge: 'Drill',
    icon: <Box className="w-4 h-4" />,
  },
  {
    id: 'fractions',
    label: 'Fractions & %',
    subtitle: 'Fraction ⇄ Percentage bridge',
    badge: 'Drill',
    icon: <Percent className="w-4 h-4" />,
  },
];

const LOGIC_OPTIONS: PracticeOption[] = [
  {
    id: 'primes',
    label: 'Primes & Divisibility',
    subtitle: 'Prime checks & divisibility rules',
    badge: 'Speed',
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    id: 'reasoning',
    label: 'Reasoning (EJOTY)',
    subtitle: 'Forward, opposite & reverse ranks',
    badge: 'Speed',
    icon: <Binary className="w-4 h-4" />,
  },
];

export const PracticeChooser: React.FC = () => {
  const { setActiveTab } = useGameStore();
  const { setOperation, setArithmeticMode } = useGridStore();

  const handleSelectArithmetic = (
    item: ArithmeticOption,
    mode: ArithmeticMode = 'grid'
  ) => {
    setOperation(item.op);
    setArithmeticMode(mode);
    setActiveTab(item.id);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-1 sm:px-4 py-1 sm:py-2 flex flex-col items-center gap-4 sm:gap-5">
      {/* Centered Header */}
      <div className="flex flex-col items-center text-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-bold uppercase tracking-widest text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Choose Practice</span>
        </span>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
          What do you want to practice?
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
          Pick any module below to enter a focused, center-aligned drill screen.
        </p>
      </div>

      {/* Section 1: Arithmetic Operations */}
      <section className="w-full flex flex-col items-center gap-2.5">
        <div className="w-full flex items-center justify-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400/90">
            Arithmetic Operations
          </span>
          <span className="text-[10px] font-mono text-zinc-500">• Grid &amp; Flashcard</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full">
          {ARITHMETIC_OPTIONS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/35 transition-all duration-200 p-3.5 sm:p-4 flex flex-col justify-between gap-3 group"
            >
              <button
                type="button"
                onClick={() => handleSelectArithmetic(item, 'grid')}
                className="w-full flex flex-col items-center text-center gap-2 cursor-pointer focus:outline-none"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 group-hover:bg-emerald-500/25 group-hover:scale-105 transition-all flex items-center justify-center font-extrabold text-xl">
                  {item.symbol}
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span className="font-bold text-base text-white group-hover:text-emerald-300 transition-colors">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-zinc-400 leading-snug">
                    {item.subtitle}
                  </span>
                </div>
              </button>

              {/* Direct Mode Selection */}
              <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => handleSelectArithmetic(item, 'grid')}
                  className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-white/[0.05] hover:bg-emerald-500 hover:text-black text-zinc-200 font-bold text-[11px] whitespace-nowrap transition-all active:scale-95"
                >
                  <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                  <span>10×10 Grid</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectArithmetic(item, 'flashcard')}
                  className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-white/[0.05] hover:bg-emerald-500 hover:text-black text-zinc-200 font-bold text-[11px] whitespace-nowrap transition-all active:scale-95"
                >
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Flashcard</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Powers & Fractions */}
      <section className="w-full flex flex-col items-center gap-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Powers &amp; Fractions
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full">
          {POWERS_FRACTIONS_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/40 hover:bg-[#101a14]/95 transition-all duration-200 p-3.5 sm:p-4 flex flex-col items-center text-center gap-2 group active:scale-[0.98]"
            >
              <div className="w-full flex items-center justify-between">
                <span className="p-2 rounded-xl bg-white/[0.05] text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                  {item.icon}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 uppercase tracking-wider group-hover:bg-emerald-500/20 group-hover:text-emerald-300 transition-colors">
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span className="font-bold text-sm sm:text-base text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1">
                  {item.label}
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </span>
                <span className="text-[11px] text-zinc-400 leading-snug">
                  {item.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: Number Theory & Logic */}
      <section className="w-full flex flex-col items-center gap-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Number Theory &amp; Logic
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full max-w-2xl mx-auto">
          {LOGIC_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className="rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border border-white/[0.08] hover:border-emerald-500/40 hover:bg-[#101a14]/95 transition-all duration-200 p-3.5 sm:p-4 flex flex-col items-center text-center gap-2 group active:scale-[0.98]"
            >
              <div className="w-full flex items-center justify-between">
                <span className="p-2 rounded-xl bg-white/[0.05] text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                  {item.icon}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-400 uppercase tracking-wider group-hover:bg-emerald-500/20 group-hover:text-emerald-300 transition-colors">
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span className="font-bold text-sm sm:text-base text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1">
                  {item.label}
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                </span>
                <span className="text-[11px] text-zinc-400 leading-snug">
                  {item.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
