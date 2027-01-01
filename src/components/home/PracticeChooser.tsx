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

interface CardTheme {
  card: string;
  accentBar: string;
  iconBox: string;
  titleHover: string;
  badge: string;
  arrow: string;
  subBtn: string;
}

interface ArithmeticOption {
  id: 'multiplication' | 'addition' | 'subtraction';
  label: string;
  symbol: string;
  op: OperationType;
  subtitle: string;
  theme: Pick<CardTheme, 'card' | 'accentBar' | 'iconBox' | 'titleHover' | 'subBtn'>;
  symbolHover: string;
}

interface PracticeOption {
  id: ModuleTab;
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  theme: Pick<CardTheme, 'card' | 'accentBar' | 'iconBox' | 'titleHover' | 'badge' | 'arrow'>;
}

const ARITHMETIC_OPTIONS: ArithmeticOption[] = [
  {
    id: 'multiplication',
    label: 'Multiplication',
    symbol: '×',
    op: 'multiply',
    subtitle: 'Tables, teens & multi-digit speed',
    symbolHover: 'group-hover:rotate-90',
    theme: {
      card: 'border-emerald-500/20 hover:border-emerald-400/60 hover:bg-emerald-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(16,185,129,0.4)]',
      accentBar: 'from-emerald-400 via-emerald-500 to-teal-400',
      iconBox: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 group-hover:bg-emerald-500/25 group-hover:border-emerald-400/60 group-hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.6)]',
      titleHover: 'group-hover:text-emerald-300',
      subBtn: 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 hover:bg-emerald-400 hover:text-black hover:border-emerald-300 hover:shadow-[0_0_14px_-2px_rgba(16,185,129,0.65)]',
    },
  },
  {
    id: 'addition',
    label: 'Addition',
    symbol: '+',
    op: 'add',
    subtitle: 'Base jumps & left-to-right sums',
    symbolHover: 'group-hover:rotate-90',
    theme: {
      card: 'border-cyan-500/20 hover:border-cyan-400/60 hover:bg-cyan-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(6,182,212,0.4)]',
      accentBar: 'from-cyan-400 via-sky-400 to-blue-400',
      iconBox: 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300 group-hover:bg-cyan-500/25 group-hover:border-cyan-400/60 group-hover:shadow-[0_0_20px_-4px_rgba(6,182,212,0.6)]',
      titleHover: 'group-hover:text-cyan-300',
      subBtn: 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 hover:bg-cyan-400 hover:text-black hover:border-cyan-300 hover:shadow-[0_0_14px_-2px_rgba(6,182,212,0.65)]',
    },
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    symbol: '−',
    op: 'subtract',
    subtitle: '10-complement & fast differences',
    symbolHover: 'group-hover:scale-125',
    theme: {
      card: 'border-amber-500/20 hover:border-amber-400/60 hover:bg-amber-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(245,158,11,0.4)]',
      accentBar: 'from-amber-400 via-orange-400 to-yellow-400',
      iconBox: 'bg-amber-500/15 border-amber-500/35 text-amber-300 group-hover:bg-amber-500/25 group-hover:border-amber-400/60 group-hover:shadow-[0_0_20px_-4px_rgba(245,158,11,0.6)]',
      titleHover: 'group-hover:text-amber-300',
      subBtn: 'bg-amber-500/10 border border-amber-500/20 text-amber-200 hover:bg-amber-400 hover:text-black hover:border-amber-300 hover:shadow-[0_0_14px_-2px_rgba(245,158,11,0.65)]',
    },
  },
];

const POWERS_FRACTIONS_OPTIONS: PracticeOption[] = [
  {
    id: 'squares',
    label: 'Squares & Roots',
    subtitle: 'N² & √X instant recall',
    badge: 'Drill',
    icon: <Square className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />,
    theme: {
      card: 'border-violet-500/20 hover:border-violet-400/60 hover:bg-violet-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(139,92,246,0.4)]',
      accentBar: 'from-violet-400 via-purple-400 to-indigo-400',
      iconBox: 'bg-violet-500/15 border border-violet-500/35 text-violet-300 group-hover:bg-violet-500/25 group-hover:border-violet-400/60 group-hover:shadow-[0_0_18px_-4px_rgba(139,92,246,0.6)]',
      titleHover: 'group-hover:text-violet-300',
      badge: 'bg-violet-500/15 text-violet-300 border border-violet-500/25 group-hover:bg-violet-400 group-hover:text-black',
      arrow: 'text-violet-400',
    },
  },
  {
    id: 'cubes',
    label: 'Cubes & Roots',
    subtitle: 'N³ & ∛X unit-digit law',
    badge: 'Drill',
    icon: <Box className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />,
    theme: {
      card: 'border-blue-500/20 hover:border-blue-400/60 hover:bg-blue-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(59,130,246,0.4)]',
      accentBar: 'from-blue-400 via-indigo-400 to-cyan-400',
      iconBox: 'bg-blue-500/15 border border-blue-500/35 text-blue-300 group-hover:bg-blue-500/25 group-hover:border-blue-400/60 group-hover:shadow-[0_0_18px_-4px_rgba(59,130,246,0.6)]',
      titleHover: 'group-hover:text-blue-300',
      badge: 'bg-blue-500/15 text-blue-300 border border-blue-500/25 group-hover:bg-blue-400 group-hover:text-black',
      arrow: 'text-blue-400',
    },
  },
  {
    id: 'fractions',
    label: 'Fractions & %',
    subtitle: 'Fraction ⇄ Percentage bridge',
    badge: 'Drill',
    icon: <Percent className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />,
    theme: {
      card: 'border-rose-500/20 hover:border-rose-400/60 hover:bg-rose-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(244,63,94,0.4)]',
      accentBar: 'from-rose-400 via-pink-400 to-orange-400',
      iconBox: 'bg-rose-500/15 border border-rose-500/35 text-rose-300 group-hover:bg-rose-500/25 group-hover:border-rose-400/60 group-hover:shadow-[0_0_18px_-4px_rgba(244,63,94,0.6)]',
      titleHover: 'group-hover:text-rose-300',
      badge: 'bg-rose-500/15 text-rose-300 border border-rose-500/25 group-hover:bg-rose-400 group-hover:text-black',
      arrow: 'text-rose-400',
    },
  },
];

const LOGIC_OPTIONS: PracticeOption[] = [
  {
    id: 'primes',
    label: 'Primes & Divisibility',
    subtitle: 'Prime checks & divisibility rules',
    badge: 'Speed',
    icon: <ShieldCheck className="w-4 h-4 transition-transform duration-300 group-hover:scale-115" />,
    theme: {
      card: 'border-teal-500/20 hover:border-teal-400/60 hover:bg-teal-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(20,184,166,0.4)]',
      accentBar: 'from-teal-400 via-emerald-400 to-cyan-400',
      iconBox: 'bg-teal-500/15 border border-teal-500/35 text-teal-300 group-hover:bg-teal-500/25 group-hover:border-teal-400/60 group-hover:shadow-[0_0_18px_-4px_rgba(20,184,166,0.6)]',
      titleHover: 'group-hover:text-teal-300',
      badge: 'bg-teal-500/15 text-teal-300 border border-teal-500/25 group-hover:bg-teal-400 group-hover:text-black',
      arrow: 'text-teal-400',
    },
  },
  {
    id: 'reasoning',
    label: 'Reasoning (EJOTY)',
    subtitle: 'Forward, opposite & reverse ranks',
    badge: 'Speed',
    icon: <Binary className="w-4 h-4 transition-transform duration-300 group-hover:scale-115" />,
    theme: {
      card: 'border-fuchsia-500/20 hover:border-fuchsia-400/60 hover:bg-fuchsia-950/25 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(217,70,239,0.4)]',
      accentBar: 'from-fuchsia-400 via-purple-400 to-pink-400',
      iconBox: 'bg-fuchsia-500/15 border border-fuchsia-500/35 text-fuchsia-300 group-hover:bg-fuchsia-500/25 group-hover:border-fuchsia-400/60 group-hover:shadow-[0_0_18px_-4px_rgba(217,70,239,0.6)]',
      titleHover: 'group-hover:text-fuchsia-300',
      badge: 'bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/25 group-hover:bg-fuchsia-400 group-hover:text-black',
      arrow: 'text-fuchsia-400',
    },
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
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border transition-all duration-300 ease-out p-3.5 sm:p-4 flex flex-col justify-between gap-3 group ${item.theme.card}`}
            >
              {/* Animated top color accent bar on hover */}
              <div
                className={`absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <button
                type="button"
                onClick={() => handleSelectArithmetic(item, 'grid')}
                className="w-full flex flex-col items-center text-center gap-2 cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-11 h-11 rounded-xl border transition-all duration-300 flex items-center justify-center font-extrabold text-xl group-hover:scale-105 ${item.theme.iconBox}`}
                >
                  <span className={`inline-block transition-transform duration-300 ${item.symbolHover}`}>
                    {item.symbol}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <span className={`font-bold text-base text-white transition-colors duration-200 ${item.theme.titleHover}`}>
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
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl font-bold text-[11px] whitespace-nowrap transition-all duration-200 active:scale-95 ${item.theme.subBtn}`}
                >
                  <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                  <span>10×10 Grid</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectArithmetic(item, 'flashcard')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl font-bold text-[11px] whitespace-nowrap transition-all duration-200 active:scale-95 ${item.theme.subBtn}`}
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
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border transition-all duration-300 ease-out p-3.5 sm:p-4 flex flex-col items-center text-center gap-2 group active:scale-[0.98] ${item.theme.card}`}
            >
              <div
                className={`absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <div className="w-full flex items-center justify-between">
                <span className={`p-2 rounded-xl transition-all duration-300 ${item.theme.iconBox}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-all duration-200 ${item.theme.badge}`}>
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span className={`font-bold text-sm sm:text-base text-white transition-colors duration-200 flex items-center gap-1 ${item.theme.titleHover}`}>
                  {item.label}
                  <ArrowRight className={`w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ${item.theme.arrow}`} />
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
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/85 backdrop-blur-xl border transition-all duration-300 ease-out p-3.5 sm:p-4 flex flex-col items-center text-center gap-2 group active:scale-[0.98] ${item.theme.card}`}
            >
              <div
                className={`absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <div className="w-full flex items-center justify-between">
                <span className={`p-2 rounded-xl transition-all duration-300 ${item.theme.iconBox}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-all duration-200 ${item.theme.badge}`}>
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span className={`font-bold text-sm sm:text-base text-white transition-colors duration-200 flex items-center gap-1 ${item.theme.titleHover}`}>
                  {item.label}
                  <ArrowRight className={`w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ${item.theme.arrow}`} />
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
