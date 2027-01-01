import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { useGridStore } from '../../store/useGridStore';
import { ArithmeticMode, ModuleTab, OperationType } from '../../types';

interface CardTheme {
  card: string;
  accentBar: string;
  titleHover: string;
  badge: string;
  subBtn: string;
}

interface ArithmeticOption {
  id: 'multiplication' | 'addition' | 'subtraction';
  label: string;
  op: OperationType;
  subtitle: string;
  image: string;
  theme: Pick<CardTheme, 'card' | 'accentBar' | 'titleHover' | 'subBtn'>;
}

interface PracticeOption {
  id: ModuleTab;
  label: string;
  subtitle: string;
  badge: string;
  image: string;
  theme: Pick<CardTheme, 'card' | 'accentBar' | 'titleHover' | 'badge'>;
}

const ARITHMETIC_OPTIONS: ArithmeticOption[] = [
  {
    id: 'multiplication',
    label: 'Multiplication',
    op: 'multiply',
    subtitle: 'Tables, teens & multi-digit speed',
    image: 'multiplication.webp',
    theme: {
      card: 'border-emerald-500/20 hover:border-emerald-400/60 hover:bg-emerald-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(16,185,129,0.4)]',
      accentBar: 'from-emerald-400 via-emerald-500 to-teal-400',
      titleHover: 'group-hover:text-emerald-300',
      subBtn: 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-200 hover:bg-emerald-400 hover:text-black hover:border-emerald-300 hover:shadow-[0_0_14px_-2px_rgba(16,185,129,0.65)]',
    },
  },
  {
    id: 'addition',
    label: 'Addition',
    op: 'add',
    subtitle: 'Base jumps & left-to-right sums',
    image: 'addition.webp',
    theme: {
      card: 'border-cyan-500/20 hover:border-cyan-400/60 hover:bg-cyan-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(6,182,212,0.4)]',
      accentBar: 'from-cyan-400 via-sky-400 to-blue-400',
      titleHover: 'group-hover:text-cyan-300',
      subBtn: 'bg-cyan-500/10 border border-cyan-500/25 text-cyan-200 hover:bg-cyan-400 hover:text-black hover:border-cyan-300 hover:shadow-[0_0_14px_-2px_rgba(6,182,212,0.65)]',
    },
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    op: 'subtract',
    subtitle: '10-complement & fast differences',
    image: 'subtraction.webp',
    theme: {
      card: 'border-amber-500/20 hover:border-amber-400/60 hover:bg-amber-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(245,158,11,0.4)]',
      accentBar: 'from-amber-400 via-orange-400 to-yellow-400',
      titleHover: 'group-hover:text-amber-300',
      subBtn: 'bg-amber-500/10 border border-amber-500/25 text-amber-200 hover:bg-amber-400 hover:text-black hover:border-amber-300 hover:shadow-[0_0_14px_-2px_rgba(245,158,11,0.65)]',
    },
  },
];

const CORE_DRILL_OPTIONS: PracticeOption[] = [
  {
    id: 'squares',
    label: 'Squares & Roots',
    subtitle: 'N² & √X instant recall',
    badge: 'Drill',
    image: 'squares.webp',
    theme: {
      card: 'border-violet-500/20 hover:border-violet-400/60 hover:bg-violet-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(139,92,246,0.4)]',
      accentBar: 'from-violet-400 via-purple-400 to-indigo-400',
      titleHover: 'group-hover:text-violet-300',
      badge: 'bg-violet-950/80 text-violet-300 border border-violet-500/35 group-hover:bg-violet-400 group-hover:text-black',
    },
  },
  {
    id: 'cubes',
    label: 'Cubes & Roots',
    subtitle: '1–30 N³ & ∛X unit law',
    badge: 'Drill',
    image: 'cubes.webp',
    theme: {
      card: 'border-blue-500/20 hover:border-blue-400/60 hover:bg-blue-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(59,130,246,0.4)]',
      accentBar: 'from-blue-400 via-indigo-400 to-cyan-400',
      titleHover: 'group-hover:text-blue-300',
      badge: 'bg-blue-950/80 text-blue-300 border border-blue-500/35 group-hover:bg-blue-400 group-hover:text-black',
    },
  },
  {
    id: 'fractions',
    label: 'Fractions & %',
    subtitle: 'Fraction ⇄ Percentage',
    badge: 'Drill',
    image: 'fractions.webp',
    theme: {
      card: 'border-rose-500/20 hover:border-rose-400/60 hover:bg-rose-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(244,63,94,0.4)]',
      accentBar: 'from-rose-400 via-pink-400 to-orange-400',
      titleHover: 'group-hover:text-rose-300',
      badge: 'bg-rose-950/80 text-rose-300 border border-rose-500/35 group-hover:bg-rose-400 group-hover:text-black',
    },
  },
  {
    id: 'primes',
    label: 'Primes & Div',
    subtitle: 'Primes & 1–23 rules',
    badge: 'Speed',
    image: 'primes.webp',
    theme: {
      card: 'border-teal-500/20 hover:border-teal-400/60 hover:bg-teal-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(20,184,166,0.4)]',
      accentBar: 'from-teal-400 via-emerald-400 to-cyan-400',
      titleHover: 'group-hover:text-teal-300',
      badge: 'bg-teal-950/80 text-teal-300 border border-teal-500/35 group-hover:bg-teal-400 group-hover:text-black',
    },
  },
  {
    id: 'reasoning',
    label: 'EJOTY Ranks',
    subtitle: 'Forward & opposite A–Z',
    badge: 'Speed',
    image: 'reasoning.webp',
    theme: {
      card: 'border-fuchsia-500/20 hover:border-fuchsia-400/60 hover:bg-fuchsia-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(217,70,239,0.4)]',
      accentBar: 'from-fuchsia-400 via-purple-400 to-pink-400',
      titleHover: 'group-hover:text-fuchsia-300',
      badge: 'bg-fuchsia-950/80 text-fuchsia-300 border border-fuchsia-500/35 group-hover:bg-fuchsia-400 group-hover:text-black',
    },
  },
];

const FORMULA_SPEED_OPTIONS: PracticeOption[] = [
  {
    id: 'trigonometry',
    label: 'Trigonometry',
    subtitle: '0°–360° values & radians',
    badge: 'Tap',
    image: 'trigonometry.webp',
    theme: {
      card: 'border-sky-500/20 hover:border-sky-400/60 hover:bg-sky-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(56,189,248,0.4)]',
      accentBar: 'from-sky-400 via-cyan-400 to-blue-400',
      titleHover: 'group-hover:text-sky-300',
      badge: 'bg-sky-950/80 text-sky-300 border border-sky-500/35 group-hover:bg-sky-400 group-hover:text-black',
    },
  },
  {
    id: 'algebra',
    label: 'Algebraic Identities',
    subtitle: 'Shortcuts & identity recall',
    badge: 'Mix',
    image: 'algebra.webp',
    theme: {
      card: 'border-indigo-500/20 hover:border-indigo-400/60 hover:bg-indigo-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(99,102,241,0.4)]',
      accentBar: 'from-indigo-400 via-violet-400 to-blue-400',
      titleHover: 'group-hover:text-indigo-300',
      badge: 'bg-indigo-950/80 text-indigo-300 border border-indigo-500/35 group-hover:bg-indigo-400 group-hover:text-black',
    },
  },
  {
    id: 'mensuration',
    label: '3D Mensuration',
    subtitle: 'Volumes, CSA/TSA & triplets',
    badge: 'Mix',
    image: 'mensuration.webp',
    theme: {
      card: 'border-lime-500/20 hover:border-lime-400/60 hover:bg-lime-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(132,204,22,0.4)]',
      accentBar: 'from-lime-400 via-green-400 to-emerald-400',
      titleHover: 'group-hover:text-lime-300',
      badge: 'bg-lime-950/80 text-lime-300 border border-lime-500/35 group-hover:bg-lime-400 group-hover:text-black',
    },
  },
  {
    id: 'tsd',
    label: 'Time, Speed & Dist',
    subtitle: 'km/h⇄m/s, Boats & Avg speed',
    badge: 'Speed',
    image: 'tsd.webp',
    theme: {
      card: 'border-orange-500/20 hover:border-orange-400/60 hover:bg-orange-950/20 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(249,115,22,0.4)]',
      accentBar: 'from-orange-400 via-amber-400 to-red-400',
      titleHover: 'group-hover:text-orange-300',
      badge: 'bg-orange-950/80 text-orange-300 border border-orange-500/35 group-hover:bg-orange-400 group-hover:text-black',
    },
  },
];

export const PracticeChooser: React.FC = () => {
  const { setActiveTab } = useGameStore();
  const { setOperation, setArithmeticMode } = useGridStore();
  const baseUrl = import.meta.env.BASE_URL || '/';

  const handleSelectArithmetic = (
    item: ArithmeticOption,
    mode: ArithmeticMode = 'grid'
  ) => {
    setOperation(item.op);
    setArithmeticMode(mode);
    setActiveTab(item.id);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-1 sm:px-4 py-2 flex flex-col items-center gap-5">
      {/* Centered Header */}
      <div className="flex flex-col items-center text-center gap-1">
        <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-bold uppercase tracking-widest text-emerald-400">
          Choose Practice
        </span>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
          {ARITHMETIC_OPTIONS.map((item) => (
            <div
              key={item.id}
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/90 backdrop-blur-xl border transition-all duration-300 ease-out p-3 flex flex-col justify-between gap-2.5 group ${item.theme.card}`}
            >
              <div
                className={`absolute top-0 left-0 z-10 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <button
                type="button"
                onClick={() => handleSelectArithmetic(item, 'grid')}
                className="w-full flex flex-col items-center text-center gap-2 cursor-pointer focus:outline-none"
              >
                <div className="w-full h-28 sm:h-28 rounded-xl overflow-hidden bg-[#060908] border border-white/[0.06] relative">
                  <img
                    src={`${baseUrl}cards/${item.image}`}
                    alt={item.label}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1410]/85 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="flex flex-col items-center gap-0.5 px-1">
                  <span className={`font-bold text-base text-white transition-colors duration-200 ${item.theme.titleHover}`}>
                    {item.label}
                  </span>
                  <span className="text-[11px] text-zinc-400 leading-snug">
                    {item.subtitle}
                  </span>
                </div>
              </button>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => handleSelectArithmetic(item, 'grid')}
                  className={`flex items-center justify-center py-1.5 px-2 rounded-xl font-bold text-[11px] whitespace-nowrap transition-all duration-200 active:scale-95 ${item.theme.subBtn}`}
                >
                  10×10 Grid
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectArithmetic(item, 'flashcard')}
                  className={`flex items-center justify-center py-1.5 px-2 rounded-xl font-bold text-[11px] whitespace-nowrap transition-all duration-200 active:scale-95 ${item.theme.subBtn}`}
                >
                  Flashcard
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Powers, Fractions & Logic */}
      <section className="w-full flex flex-col items-center gap-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Powers, Fractions &amp; Logic
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 w-full">
          {CORE_DRILL_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/90 backdrop-blur-xl border transition-all duration-300 ease-out p-2.5 flex flex-col items-center text-center gap-2 group active:scale-[0.98] ${item.theme.card}`}
            >
              <div
                className={`absolute top-0 left-0 z-10 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <div className="w-full h-24 sm:h-24 rounded-xl overflow-hidden bg-[#060908] border border-white/[0.06] relative">
                <img
                  src={`${baseUrl}cards/${item.image}`}
                  alt={item.label}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1410]/80 via-transparent to-transparent pointer-events-none" />
                <span className={`absolute top-2 right-2 backdrop-blur-md text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-all duration-200 ${item.theme.badge}`}>
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5 px-1 pb-0.5">
                <span className={`font-bold text-sm text-white transition-colors duration-200 ${item.theme.titleHover}`}>
                  {item.label}
                </span>
                <span className="text-[11px] text-zinc-400 leading-snug">
                  {item.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: Formulas & Applied Speed */}
      <section className="w-full flex flex-col items-center gap-2.5">
        <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
          Formulas &amp; Applied Speed
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
          {FORMULA_SPEED_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative overflow-hidden rounded-2xl bg-[#0d1410]/90 backdrop-blur-xl border transition-all duration-300 ease-out p-2.5 flex flex-col items-center text-center gap-2 group active:scale-[0.98] ${item.theme.card}`}
            >
              <div
                className={`absolute top-0 left-0 z-10 h-[2px] w-0 group-hover:w-full bg-gradient-to-r transition-all duration-300 ${item.theme.accentBar}`}
              />

              <div className="w-full h-24 sm:h-24 rounded-xl overflow-hidden bg-[#060908] border border-white/[0.06] relative">
                <img
                  src={`${baseUrl}cards/${item.image}`}
                  alt={item.label}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1410]/80 via-transparent to-transparent pointer-events-none" />
                <span className={`absolute top-2 right-2 backdrop-blur-md text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider transition-all duration-200 ${item.theme.badge}`}>
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-col items-center gap-0.5 px-1 pb-0.5">
                <span className={`font-bold text-sm text-white transition-colors duration-200 ${item.theme.titleHover}`}>
                  {item.label}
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
