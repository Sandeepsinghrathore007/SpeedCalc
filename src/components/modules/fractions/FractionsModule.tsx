import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GlassCard } from '../../common/GlassCard';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { FRACTIONS_DATA } from '../../../utils/formulas';
import { Lightbulb, FastForward, CheckCircle2 } from 'lucide-react';

type FractionMode = 'frac_to_pct' | 'pct_to_frac' | 'mixed';
type FractionRange = 'all' | 'custom';

export const FractionsModule: React.FC = () => {
  const [mode, setMode] = useState<FractionMode>('frac_to_pct');
  const [range, setRange] = useState<FractionRange>('all');
  const [customMin, setCustomMin] = useState(2);
  const [customMax, setCustomMax] = useState(12);
  const [question, setQuestion] = useState<{
    prompt: string;
    subtext: string;
    targetVal: string;
    altVal?: string;
    fraction: string;
    pct: number;
    pctStr: string;
    isPctToFrac: boolean;
  } | null>(null);

  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    let pool = FRACTIONS_DATA;
    if (range === 'custom') {
      const minD = Math.max(2, customMin);
      const maxD = Math.max(minD, customMax);
      const filtered = FRACTIONS_DATA.filter((item) => {
        const denom = parseInt(item.frac.split('/')[1], 10);
        return denom >= minD && denom <= maxD;
      });
      if (filtered.length > 0) {
        pool = filtered;
      }
    }

    const item = pool[Math.floor(Math.random() * pool.length)];
    const isPctToFrac = mode === 'pct_to_frac' || (mode === 'mixed' && Math.random() > 0.5);

    if (isPctToFrac) {
      setQuestion({
        prompt: `${item.str} = ?`,
        subtext: 'Convert percentage to irreducible fraction',
        targetVal: item.frac,
        fraction: item.frac,
        pct: item.pct,
        pctStr: item.str,
        isPctToFrac: true,
      });
    } else {
      setQuestion({
        prompt: `${item.frac} = ?`,
        subtext: 'Convert fraction to percentage (e.g. 37.5 or 37.5%)',
        targetVal: item.pct.toString(),
        altVal: item.str,
        fraction: item.frac,
        pct: item.pct,
        pctStr: item.str,
        isPctToFrac: false,
      });
    }

    setInputVal('');
    setShowHint(false);
    setStartTime(Date.now());
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [mode, range, customMin, customMax]);

  useEffect(() => {
    nextQuestion();
  }, [nextQuestion]);

  useEffect(() => {
    const interval = setInterval(() => {
      const sec = Math.max(0, (Date.now() - startTime) / 1000);
      setElapsed(`${sec.toFixed(1)}s`);
    }, 100);
    return () => clearInterval(interval);
  }, [startTime]);

  const checkAnswer = (val: string): boolean => {
    if (!question) return false;
    const clean = val.trim().replace(/%/g, '');

    if (question.isPctToFrac) {
      return clean === question.targetVal;
    }

    // Number comparison with decimal tolerance
    const num = parseFloat(clean);
    if (isNaN(num)) return false;

    // Check exact or rounded within 0.1
    return Math.abs(num - question.pct) < 0.1 || clean === question.targetVal;
  };

  const handleSubmit = (valToTest: string) => {
    if (!question) return;
    const clean = valToTest.trim();
    if (!clean) return;

    const timeSpent = Math.max(0.1, (Date.now() - startTime) / 1000);
    const isCorrect = checkAnswer(clean);

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: clean,
      correctValue: question.isPctToFrac ? question.targetVal : question.pctStr,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'fractions',
    });

    if (isCorrect) {
      nextQuestion();
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 350);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit(inputVal);
    } else if (e.key.toLowerCase() === 'h') {
      e.preventDefault();
      setShowHint((prev) => !prev);
    } else if (e.code === 'Space') {
      e.preventDefault();
      nextQuestion();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    setInputVal(nextVal);
    if (checkAnswer(nextVal)) {
      handleSubmit(nextVal);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-4 sm:gap-6 px-1 sm:px-4">
      <GlassCard className="w-full p-4 sm:p-6 md:p-8 flex flex-col items-center gap-5 sm:gap-6">
        {/* Top bar controls */}
        <div className="w-full flex flex-wrap items-center justify-center sm:justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <SegmentedControl<FractionMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'Fraction → %', value: 'frac_to_pct' },
              { label: '% → Fraction', value: 'pct_to_frac' },
              { label: 'Mixed', value: 'mixed' },
            ]}
          />

          <SegmentedControl<FractionRange>
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { label: 'All (1/2-1/12)', value: 'all' },
              { label: '⚙ Custom', value: 'custom' },
            ]}
          />
        </div>

        {/* Custom range inputs */}
        {range === 'custom' && (
          <CustomRangeInput
            min={customMin}
            max={customMax}
            onApply={(min, max) => {
              setCustomMin(min);
              setCustomMax(max);
            }}
            minBound={2}
            maxBound={20}
            label="Denominators"
          />
        )}

        {/* Prompt Equation Box */}
        {question && (
          <div className="w-full flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.06] relative text-center">
            <span className="text-3xl md:text-5xl font-black font-mono tracking-tight text-white mb-2 text-center">
              {question.prompt}
            </span>
            <span className="text-xs font-semibold text-zinc-400 text-center">{question.subtext}</span>
            <span className="absolute top-3 right-4 font-mono text-xs font-bold text-zinc-500 bg-white/[0.06] px-2 py-0.5 rounded">
              {elapsed}
            </span>
          </div>
        )}

        {/* Answer Input Row */}
        <div className="flex items-center gap-3 w-full max-w-xs">
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={question?.isPctToFrac ? 'e.g. 3/8' : 'e.g. 37.5'}
            className={`w-full py-3 px-4 text-center text-2xl font-mono font-black bg-white/[0.06] border rounded-xl text-white placeholder-zinc-600 focus:outline-none transition-all ${
              isError
                ? 'animate-shake border-rose-500 bg-rose-950/40 text-rose-300'
                : 'border-white/[0.12] focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
            }`}
          />
          <button
            type="button"
            onClick={() => handleSubmit(inputVal)}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm flex items-center gap-1.5 active:scale-95 transition-all shadow-none"
          >
            <span>Submit</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>

        {/* Expandable Hint Box */}
        {showHint && question && (
          <div className="w-full p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-left flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
                💡 Fraction ⇄ Percentage Bridge
              </span>
              <span className="text-[10px] text-zinc-400">Shortcut (H)</span>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-xs md:text-sm font-bold text-amber-300">
              {question.fraction} = {question.pctStr}
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Base unit anchor: Multiply or divide the fundamental fraction by unit factor to derive rapidly.
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-bold text-zinc-300 hover:text-white transition-all"
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Fraction Rule [H]</span>
          </button>

          <button
            type="button"
            onClick={nextQuestion}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs font-bold text-zinc-300 hover:text-white transition-all"
          >
            <FastForward className="w-4 h-4 text-zinc-400" />
            <span>Skip [Space]</span>
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
