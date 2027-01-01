import React from 'react';
import { GlassCard } from './GlassCard';
import { Lightbulb, FastForward, CheckCircle2 } from 'lucide-react';

export type DrillAccent =
  | 'emerald'
  | 'sky'
  | 'orange'
  | 'indigo'
  | 'lime'
  | 'teal'
  | 'violet'
  | 'blue'
  | 'rose'
  | 'fuchsia';

interface DrillShellProps {
  accent?: DrillAccent;
  controls?: React.ReactNode;
  extraControls?: React.ReactNode;
  topicTag?: string;
  prompt: string;
  subtext?: string;
  elapsed: string;
  compactPrompt?: boolean;
  children: React.ReactNode;
  showHint: boolean;
  hintTag?: string;
  hintFormula?: string;
  hintExplanation?: string;
  hintButtonLabel?: string;
  onToggleHint: () => void;
  onSkip: () => void;
}

const ACCENT_MAP: Record<
  DrillAccent,
  { tag: string; hintBox: string; hintTitle: string }
> = {
  emerald: {
    tag: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
    hintBox: 'bg-emerald-950/30 border-emerald-500/30',
    hintTitle: 'text-emerald-400',
  },
  sky: {
    tag: 'bg-sky-500/10 border-sky-500/25 text-sky-400',
    hintBox: 'bg-sky-950/30 border-sky-500/30',
    hintTitle: 'text-sky-400',
  },
  orange: {
    tag: 'bg-orange-500/10 border-orange-500/25 text-orange-400',
    hintBox: 'bg-orange-950/30 border-orange-500/30',
    hintTitle: 'text-orange-400',
  },
  indigo: {
    tag: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400',
    hintBox: 'bg-indigo-950/30 border-indigo-500/30',
    hintTitle: 'text-indigo-400',
  },
  lime: {
    tag: 'bg-lime-500/10 border-lime-500/25 text-lime-400',
    hintBox: 'bg-lime-950/30 border-lime-500/30',
    hintTitle: 'text-lime-400',
  },
  teal: {
    tag: 'bg-teal-500/10 border-teal-500/25 text-teal-400',
    hintBox: 'bg-teal-950/30 border-teal-500/30',
    hintTitle: 'text-teal-400',
  },
  violet: {
    tag: 'bg-violet-500/10 border-violet-500/25 text-violet-400',
    hintBox: 'bg-violet-950/30 border-violet-500/30',
    hintTitle: 'text-violet-400',
  },
  blue: {
    tag: 'bg-blue-500/10 border-blue-500/25 text-blue-400',
    hintBox: 'bg-blue-950/30 border-blue-500/30',
    hintTitle: 'text-blue-400',
  },
  rose: {
    tag: 'bg-rose-500/10 border-rose-500/25 text-rose-400',
    hintBox: 'bg-rose-950/30 border-rose-500/30',
    hintTitle: 'text-rose-400',
  },
  fuchsia: {
    tag: 'bg-fuchsia-500/10 border-fuchsia-500/25 text-fuchsia-400',
    hintBox: 'bg-fuchsia-950/30 border-fuchsia-500/30',
    hintTitle: 'text-fuchsia-400',
  },
};

export const DrillShell: React.FC<DrillShellProps> = ({
  accent = 'emerald',
  controls,
  extraControls,
  topicTag,
  prompt,
  subtext,
  elapsed,
  compactPrompt = false,
  children,
  showHint,
  hintTag,
  hintFormula,
  hintExplanation,
  hintButtonLabel = 'Hint [H]',
  onToggleHint,
  onSkip,
}) => {
  const styles = ACCENT_MAP[accent];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center px-1 sm:px-3">
      <GlassCard className="w-full p-4 sm:p-6 flex flex-col items-center gap-4 sm:gap-5">
        {/* Top Controls Row */}
        {controls && (
          <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-2.5 pb-3.5 border-b border-white/[0.08]">
            {controls}
          </div>
        )}

        {extraControls}

        {/* Modular Structured Prompt Stage */}
        <div className="w-full flex flex-col items-center justify-center px-4 py-5 sm:py-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06] relative text-center gap-2">
          <div className="w-full flex items-center justify-center min-h-[20px]">
            {topicTag && (
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-bold uppercase tracking-wider ${styles.tag}`}
              >
                {topicTag}
              </span>
            )}
            <span className="absolute top-3 right-3.5 font-mono text-[11px] font-bold text-zinc-400 bg-white/[0.06] px-2 py-0.5 rounded-md">
              {elapsed}
            </span>
          </div>

          <span
            className={`font-black font-mono tracking-tight text-white text-center leading-snug ${
              compactPrompt
                ? 'text-xl sm:text-2xl md:text-3xl'
                : 'text-2xl sm:text-4xl md:text-5xl'
            }`}
          >
            {prompt}
          </span>

          {subtext && (
            <span className="text-xs font-medium text-zinc-400 text-center">
              {subtext}
            </span>
          )}
        </div>

        {/* Answer Input or Tap Options */}
        {children}

        {/* Expandable Hint Box */}
        {showHint && (hintTag || hintFormula || hintExplanation) && (
          <div className={`w-full p-3.5 rounded-xl border text-left flex flex-col gap-1.5 ${styles.hintBox}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-extrabold uppercase tracking-wider ${styles.hintTitle}`}>
                💡 {hintTag || 'Strategy Hint'}
              </span>
              <span className="text-[10px] text-zinc-400">Shortcut (H)</span>
            </div>
            {hintFormula && (
              <div className="p-2 rounded-lg bg-black/40 font-mono text-xs sm:text-sm font-bold text-amber-300">
                {hintFormula}
              </div>
            )}
            {hintExplanation && (
              <p className="text-xs text-zinc-300 leading-relaxed">{hintExplanation}</p>
            )}
          </div>
        )}

        {/* Sleek Action Buttons */}
        <div className="flex items-center gap-2.5 pt-0.5">
          <button
            type="button"
            onClick={onToggleHint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white transition-all active:scale-95"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>{hintButtonLabel}</span>
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-semibold text-zinc-300 hover:text-white transition-all active:scale-95"
          >
            <FastForward className="w-3.5 h-3.5 text-zinc-400" />
            <span>Skip [Space]</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
};

interface NumericAnswerRowProps {
  inputRef: React.RefObject<HTMLInputElement>;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  placeholder?: string;
  maxLength?: number;
  isError: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  uppercase?: boolean;
  accent?: DrillAccent;
}

const INPUT_ACCENT: Record<DrillAccent, { ring: string; btn: string }> = {
  emerald: {
    ring: 'focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20',
    btn: 'bg-emerald-500 hover:bg-emerald-400 text-black',
  },
  sky: {
    ring: 'focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20',
    btn: 'bg-sky-400 hover:bg-sky-300 text-black',
  },
  orange: {
    ring: 'focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20',
    btn: 'bg-orange-400 hover:bg-orange-300 text-black',
  },
  indigo: {
    ring: 'focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20',
    btn: 'bg-indigo-400 hover:bg-indigo-300 text-black',
  },
  lime: {
    ring: 'focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20',
    btn: 'bg-lime-400 hover:bg-lime-300 text-black',
  },
  teal: {
    ring: 'focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20',
    btn: 'bg-teal-400 hover:bg-teal-300 text-black',
  },
  violet: {
    ring: 'focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20',
    btn: 'bg-violet-400 hover:bg-violet-300 text-black',
  },
  blue: {
    ring: 'focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20',
    btn: 'bg-blue-400 hover:bg-blue-300 text-black',
  },
  rose: {
    ring: 'focus:border-rose-400 focus:ring-2 focus:ring-rose-400/20',
    btn: 'bg-rose-400 hover:bg-rose-300 text-black',
  },
  fuchsia: {
    ring: 'focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20',
    btn: 'bg-fuchsia-400 hover:bg-fuchsia-300 text-black',
  },
};

export const NumericAnswerRow: React.FC<NumericAnswerRowProps> = ({
  inputRef,
  value,
  onChange,
  onKeyDown,
  onSubmit,
  placeholder = 'Answer',
  maxLength = 6,
  isError,
  inputMode = 'numeric',
  uppercase = false,
  accent = 'emerald',
}) => {
  const styles = INPUT_ACCENT[accent];
  return (
    <div className="flex items-center gap-2.5 w-full max-w-sm">
      <input
        ref={inputRef}
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full h-11 px-3.5 text-center text-lg sm:text-xl font-mono font-bold bg-white/[0.06] border rounded-xl text-white placeholder-zinc-500 focus:outline-none transition-all ${
          uppercase ? 'uppercase' : ''
        } ${
          isError
            ? 'animate-shake border-rose-500 bg-rose-950/40 text-rose-300'
            : `border-white/[0.12] ${styles.ring}`
        }`}
      />
      <button
        type="button"
        onClick={onSubmit}
        className={`h-11 px-4 sm:px-5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0 active:scale-95 transition-all shadow-none ${styles.btn}`}
      >
        <span>Submit</span>
        <CheckCircle2 className="w-4 h-4" />
      </button>
    </div>
  );
};
