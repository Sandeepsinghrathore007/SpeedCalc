import React, { useState, useEffect, useCallback, useRef } from 'react';
import { DrillShell } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { Shield, Puzzle, CheckCircle, XCircle } from 'lucide-react';

type PrimeMode = 'primes' | 'divisibility';
type PrimeRange = 'default' | 'custom';

const PRIMES_SET = new Set([
  2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97
]);

function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  if (n < 100) return PRIMES_SET.has(n);
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

export const PrimesModule: React.FC = () => {
  const [mode, setMode] = useState<PrimeMode>('primes');
  const [range, setRange] = useState<PrimeRange>('default');
  const [customMin, setCustomMin] = useState(2);
  const [customMax, setCustomMax] = useState(200);
  const [question, setQuestion] = useState<{
    topicTag: string;
    prompt: string;
    subtext: string;
    correctAnswer: string;
    hintTag: string;
    hintFormula: string;
    hintExplanation: string;
  } | null>(null);

  const [showHint, setShowHint] = useState(false);
  const startTimeRef = useRef(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    if (mode === 'primes') {
      let n = 0;
      if (range === 'custom') {
        const minN = Math.max(2, customMin);
        const maxN = Math.max(minN, customMax);
        n = Math.floor(Math.random() * (maxN - minN + 1)) + minN;
      } else {
        n = Math.floor(Math.random() * 88) + 11;
      }
      const isPrime = isPrimeNumber(n);
      setQuestion({
        topicTag: 'Prime Identification',
        prompt: n.toString(),
        subtext: 'Is this number Prime or Composite?',
        correctAnswer: isPrime ? 'PRIME' : 'COMPOSITE',
        hintTag: isPrime ? 'Prime Number' : 'Composite Number',
        hintFormula: isPrime
          ? `${n} has only two factors: 1 and ${n}.`
          : `${n} is divisible by smaller primes (check 2, 3, 5, 7).`,
        hintExplanation:
          'Prime numbers cannot be divided evenly except by 1 and itself. Check square root bounds (√N).',
      });
    } else {
      const divisors = [3, 4, 6, 7, 8, 9, 11, 12, 13, 17, 19, 23];
      const div = divisors[Math.floor(Math.random() * divisors.length)];
      const isDivisible = Math.random() > 0.5;
      let n = 0;

      if (range === 'custom') {
        const minN = Math.max(div, customMin);
        const maxN = Math.max(minN, customMax);
        const minMult = Math.ceil(minN / div);
        const maxMult = Math.floor(maxN / div);
        const mult = maxMult > minMult
          ? Math.floor(Math.random() * (maxMult - minMult + 1)) + minMult
          : minMult;

        if (isDivisible) {
          n = mult * div;
        } else {
          const remainder = Math.floor(Math.random() * (div - 1)) + 1;
          n = mult * div + remainder;
        }
      } else {
        const mult = Math.floor(Math.random() * 80) + 12;
        n = isDivisible
          ? mult * div
          : mult * div + (Math.floor(Math.random() * (div - 1)) + 1);
      }

      const rulesMap: Record<number, string> = {
        3: 'Sum of digits must be divisible by 3.',
        4: 'Last two digits must be divisible by 4.',
        6: 'Must be divisible by both 2 (even) and 3 (digit sum).',
        7: 'Subtract (last digit × 2) from remaining digits; result divisible by 7.',
        8: 'Last 3 digits must be divisible by 8.',
        9: 'Sum of digits must be divisible by 9.',
        11: 'Alternating sum difference of odd & even positioned digits is 0 or multiple of 11.',
        12: 'Must be divisible by both 3 and 4.',
        13: 'Add (last digit × 4) to remaining digits; result divisible by 13.',
        17: 'Subtract (last digit × 5) from remaining digits; result divisible by 17.',
        19: 'Add (last digit × 2) to remaining digits; result divisible by 19.',
        23: 'Add (last digit × 7) to remaining digits; result divisible by 23.',
      };

      setQuestion({
        topicTag: `Divisibility Rule • ÷ ${div}`,
        prompt: `${n} ÷ ${div} ?`,
        subtext: `Is ${n} divisible by ${div}?`,
        correctAnswer: n % div === 0 ? 'YES' : 'NO',
        hintTag: `Divisibility by ${div} Rule`,
        hintFormula: `${n} ÷ ${div} = ${(n / div).toFixed(2)}`,
        hintExplanation: rulesMap[div] || '',
      });
    }

    setShowHint(false);
    startTimeRef.current = Date.now();
    setElapsed('0.0s');
  }, [mode, range, customMin, customMax]);

  useEffect(() => {
    nextQuestion();
  }, [nextQuestion]);

  useEffect(() => {
    const interval = setInterval(() => {
      const sec = Math.max(0, (Date.now() - startTimeRef.current) / 1000);
      setElapsed(`${sec.toFixed(1)}s`);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleChoice = useCallback((choice: string) => {
    if (!question) return;
    const timeSpent = Math.max(0.1, (Date.now() - startTimeRef.current) / 1000);
    const isCorrect = choice === question.correctAnswer;

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: choice,
      correctValue: question.correctAnswer,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'primes',
    });

    nextQuestion();
  }, [question, recordAttempt, nextQuestion]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      const k = e.key.toUpperCase();
      if (mode === 'primes') {
        if (k === 'P' || k === '1') handleChoice('PRIME');
        else if (k === 'C' || k === '2') handleChoice('COMPOSITE');
      } else {
        if (k === 'Y' || k === '1') handleChoice('YES');
        else if (k === 'N' || k === '2') handleChoice('NO');
      }

      if (k === 'H') {
        e.preventDefault();
        setShowHint((p) => !p);
      } else if (e.code === 'Space') {
        e.preventDefault();
        nextQuestion();
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [mode, handleChoice, nextQuestion]);

  return (
    <DrillShell
      accent="teal"
      controls={
        <>
          <SegmentedControl<PrimeMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'Primes', value: 'primes' },
              { label: 'Divisibility (1–23)', value: 'divisibility' },
            ]}
          />

          <SegmentedControl<PrimeRange>
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { label: mode === 'primes' ? '11-99' : 'Default', value: 'default' },
              { label: '⚙ Custom', value: 'custom' },
            ]}
          />
        </>
      }
      extraControls={
        range === 'custom' ? (
          <CustomRangeInput
            min={customMin}
            max={customMax}
            onApply={(min, max) => {
              setCustomMin(min);
              setCustomMax(max);
            }}
            minBound={2}
            maxBound={2000}
            label={mode === 'primes' ? 'Primes Range' : 'Divisibility Range'}
          />
        ) : null
      }
      topicTag={question?.topicTag}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag={question?.hintTag}
      hintFormula={question?.hintFormula}
      hintExplanation={question?.hintExplanation}
      hintButtonLabel="Rule [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      <div className="grid grid-cols-2 gap-2.5 w-full max-w-md">
        {mode === 'primes' ? (
          <>
            <button
              type="button"
              onClick={() => handleChoice('PRIME')}
              className="py-2.5 sm:py-3 px-3.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 text-teal-300 font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <Shield className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Prime [P]</span>
            </button>

            <button
              type="button"
              onClick={() => handleChoice('COMPOSITE')}
              className="py-2.5 sm:py-3 px-3.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <Puzzle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Composite [C]</span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => handleChoice('YES')}
              className="py-2.5 sm:py-3 px-3.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 text-teal-300 font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Yes [Y]</span>
            </button>

            <button
              type="button"
              onClick={() => handleChoice('NO')}
              className="py-2.5 sm:py-3 px-3.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 font-bold text-sm sm:text-base flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            >
              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>No [N]</span>
            </button>
          </>
        )}
      </div>
    </DrillShell>
  );
};
