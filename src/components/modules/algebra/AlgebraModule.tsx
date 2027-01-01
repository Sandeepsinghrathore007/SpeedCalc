import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { useGameStore } from '../../../store/useGameStore';
import { ALGEBRA_IDENTITIES } from '../../../utils/formulas';

type AlgebraMode = 'numeric' | 'recall';

interface AlgebraQuestion {
  topicTag: string;
  prompt: string;
  subtext: string;
  targetVal: string;
  options?: string[];
  hintTag: string;
  hintFormula: string;
  hintExplanation: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const AlgebraModule: React.FC = () => {
  const [mode, setMode] = useState<AlgebraMode>('numeric');
  const [question, setQuestion] = useState<AlgebraQuestion | null>(null);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt, setShowMobileNumpad } = useGameStore();

  useEffect(() => {
    setShowMobileNumpad(mode === 'numeric');
    return () => setShowMobileNumpad(true);
  }, [mode, setShowMobileNumpad]);

  const nextQuestion = useCallback(() => {
    setWrongOption(null);

    if (mode === 'recall') {
      const item = ALGEBRA_IDENTITIES[Math.floor(Math.random() * ALGEBRA_IDENTITIES.length)];
      const isZeroCond = item.lhs.startsWith('If a + b + c = 0');
      setQuestion({
        topicTag: isZeroCond ? 'Condition: a + b + c = 0' : 'Algebraic Identity',
        prompt: isZeroCond ? 'a³ + b³ + c³ = ?' : `${item.lhs} = ?`,
        subtext: 'Select the matching algebraic expansion',
        targetVal: item.rhs,
        options: shuffle([item.rhs, ...item.distractors]),
        hintTag: 'Algebraic Identity',
        hintFormula: `${item.lhs} = ${item.rhs}`,
        hintExplanation: item.hint,
      });
    } else {
      const variant = Math.floor(Math.random() * 6);
      if (variant === 0) {
        const k = Math.floor(Math.random() * 11) + 3;
        const ans = k * k - 2;
        setQuestion({
          topicTag: 'Reciprocal Square • k² − 2',
          prompt: `x + 1/x = ${k} → x² + 1/x² = ?`,
          subtext: 'Square and subtract 2',
          targetVal: ans.toString(),
          hintTag: 'Reciprocal Square Shortcut',
          hintFormula: `x² + 1/x² = ${k}² − 2 = ${ans}`,
          hintExplanation: 'Square both sides and subtract 2 (since 2·x·1/x = 2).',
        });
      } else if (variant === 1) {
        const k = Math.floor(Math.random() * 11) + 2;
        const ans = k * k + 2;
        setQuestion({
          topicTag: 'Negative Reciprocal • k² + 2',
          prompt: `x − 1/x = ${k} → x² + 1/x² = ?`,
          subtext: 'Square and add 2',
          targetVal: ans.toString(),
          hintTag: 'Negative Reciprocal Square',
          hintFormula: `x² + 1/x² = ${k}² + 2 = ${ans}`,
          hintExplanation: 'Square both sides and add 2 to cancel −2ab.',
        });
      } else if (variant === 2) {
        const k = Math.floor(Math.random() * 7) + 2;
        const ans = k * k * k - 3 * k;
        setQuestion({
          topicTag: 'Reciprocal Cube • k³ − 3k',
          prompt: `x + 1/x = ${k} → x³ + 1/x³ = ?`,
          subtext: 'Cube k and subtract 3k',
          targetVal: ans.toString(),
          hintTag: 'Reciprocal Cube Shortcut',
          hintFormula: `x³ + 1/x³ = ${k}³ − 3(${k}) = ${ans}`,
          hintExplanation: 'Use a³ + b³ = (a + b)³ − 3ab(a + b) with ab = 1.',
        });
      } else if (variant === 3) {
        const a = Math.floor(Math.random() * 13) + 4;
        const b = Math.floor(Math.random() * 10) + 2;
        const ans = 4 * a * b;
        setQuestion({
          topicTag: '(a + b)² − (a − b)² = 4ab',
          prompt: `(${a} + ${b})² − (${a} − ${b})² = ?`,
          subtext: 'Compute 4ab directly',
          targetVal: ans.toString(),
          hintTag: '4ab Identity',
          hintFormula: `4 × ${a} × ${b} = ${ans}`,
          hintExplanation: 'Never expand both squares — compute 4ab directly.',
        });
      } else if (variant === 4) {
        const b = Math.floor(Math.random() * 18) + 12;
        const diff = Math.floor(Math.random() * 5) + 2;
        const a = b + diff;
        const ans = (a + b) * (a - b);
        setQuestion({
          topicTag: 'Difference of Squares • (a+b)(a−b)',
          prompt: `${a}² − ${b}² = ?`,
          subtext: 'Multiply sum by difference',
          targetVal: ans.toString(),
          hintTag: 'a² − b² Factoring',
          hintFormula: `(${a} + ${b})(${a} − ${b}) = ${a + b} × ${diff} = ${ans}`,
          hintExplanation: 'Multiply (a + b) × (a − b) instead of squaring separately.',
        });
      } else {
        const a = Math.floor(Math.random() * 5) + 2;
        const b = Math.floor(Math.random() * 5) + 2;
        const c = a + b;
        const ans = 3 * a * b * c;
        setQuestion({
          topicTag: 'a + b + c = 0 ⇒ 3abc',
          prompt: `(−${a})³ + (−${b})³ + ${c}³ = ?`,
          subtext: 'Bases sum to 0 → compute 3abc',
          targetVal: ans.toString(),
          hintTag: 'Zero-Sum Cube Law',
          hintFormula: `3 × (−${a}) × (−${b}) × ${c} = ${ans}`,
          hintExplanation: 'Since the three bases sum to 0, their cubes sum to 3abc.',
        });
      }
    }

    setInputVal('');
    setShowHint(false);
    setStartTime(Date.now());
    if (mode === 'numeric') {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [mode]);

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

  const handleNumericSubmit = (valToTest: string) => {
    if (!question) return;
    const clean = valToTest.trim();
    if (!clean) return;

    const timeSpent = Math.max(0.1, (Date.now() - startTime) / 1000);
    const isCorrect = clean === question.targetVal;

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: clean,
      correctValue: question.targetVal,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'algebra',
    });

    if (isCorrect) {
      nextQuestion();
    } else {
      setIsError(true);
      setTimeout(() => setIsError(false), 350);
    }
  };

  const handleOptionChoice = useCallback((choice: string) => {
    if (!question) return;
    const timeSpent = Math.max(0.1, (Date.now() - startTime) / 1000);
    const isCorrect = choice === question.targetVal;

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: choice,
      correctValue: question.targetVal,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'algebra',
    });

    if (isCorrect) {
      nextQuestion();
    } else {
      setWrongOption(choice);
      setTimeout(() => setWrongOption(null), 350);
    }
  }, [question, startTime, recordAttempt, nextQuestion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleNumericSubmit(inputVal);
    } else if (e.key.toLowerCase() === 'h') {
      e.preventDefault();
      setShowHint((prev) => !prev);
    } else if (e.code === 'Space') {
      e.preventDefault();
      nextQuestion();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value.replace(/[^0-9]/g, '');
    setInputVal(nextVal);
    if (question && nextVal === question.targetVal) {
      handleNumericSubmit(nextVal);
    }
  };

  useEffect(() => {
    if (mode !== 'recall') return;
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (!question?.options) return;

      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && question.options[idx]) {
        e.preventDefault();
        handleOptionChoice(question.options[idx]);
      } else if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        setShowHint((p) => !p);
      } else if (e.code === 'Space') {
        e.preventDefault();
        nextQuestion();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [mode, question, handleOptionChoice, nextQuestion]);

  return (
    <DrillShell
      accent="indigo"
      controls={
        <div className="w-full flex justify-center">
          <SegmentedControl<AlgebraMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'Numeric Shortcuts', value: 'numeric' },
              { label: 'Identity Recall', value: 'recall' },
            ]}
          />
        </div>
      }
      topicTag={question?.topicTag}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      compactPrompt
      showHint={showHint}
      hintTag={question?.hintTag}
      hintFormula={question?.hintFormula}
      hintExplanation={question?.hintExplanation}
      hintButtonLabel="Identity Hint [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      {mode === 'numeric' ? (
        <NumericAnswerRow
          inputRef={inputRef}
          value={inputVal}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onSubmit={() => handleNumericSubmit(inputVal)}
          placeholder="Answer"
          maxLength={6}
          isError={isError}
          accent="indigo"
        />
      ) : (
        question?.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
            {question.options.map((opt, idx) => {
              const isWrong = wrongOption === opt;
              return (
                <button
                  key={`${opt}-${idx}`}
                  type="button"
                  onClick={() => handleOptionChoice(opt)}
                  className={`py-2.5 sm:py-3 px-3.5 rounded-xl border font-mono font-bold text-xs sm:text-sm flex items-center gap-2 text-left active:scale-[0.98] transition-all ${
                    isWrong
                      ? 'animate-shake bg-rose-950/60 border-rose-500 text-rose-300'
                      : 'bg-indigo-500/10 hover:bg-indigo-500/20 border-indigo-500/30 hover:border-indigo-400/60 text-indigo-200 hover:text-white'
                  }`}
                >
                  <span className="text-[10px] font-bold text-zinc-500 bg-white/[0.06] px-1.5 py-0.5 rounded shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>
        )
      )}
    </DrillShell>
  );
};
