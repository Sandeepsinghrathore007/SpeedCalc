import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { useGameStore } from '../../../store/useGameStore';
import { MENSURATION_FORMULAS } from '../../../utils/formulas';

type MensurationMode = 'recall' | 'calc';

interface MensurationQuestion {
  topicTag: string;
  prompt: string;
  subtext: string;
  targetVal: string;
  options?: string[];
  hintTag: string;
  hintFormula: string;
  hintExplanation: string;
}

const CONE_TRIPLETS: [number, number, number][] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [9, 12, 15],
  [8, 15, 17],
  [7, 24, 25],
  [12, 16, 20],
];

const CUBOID_TRIPLETS: [number, number, number, number][] = [
  [2, 3, 6, 7],
  [1, 4, 8, 9],
  [2, 6, 9, 11],
  [3, 4, 12, 13],
  [4, 4, 7, 9],
  [6, 6, 7, 11],
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MensurationModule: React.FC = () => {
  const [mode, setMode] = useState<MensurationMode>('recall');
  const [question, setQuestion] = useState<MensurationQuestion | null>(null);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt, setShowMobileNumpad } = useGameStore();

  useEffect(() => {
    setShowMobileNumpad(mode === 'calc');
    return () => setShowMobileNumpad(true);
  }, [mode, setShowMobileNumpad]);

  const nextQuestion = useCallback(() => {
    setWrongOption(null);

    if (mode === 'recall') {
      const item = MENSURATION_FORMULAS[Math.floor(Math.random() * MENSURATION_FORMULAS.length)];
      setQuestion({
        topicTag: item.shape,
        prompt: `${item.metric} = ?`,
        subtext: 'Select the exact 3D mensuration formula',
        targetVal: item.answer,
        options: shuffle([item.answer, ...item.distractors]),
        hintTag: `${item.shape} • ${item.metric}`,
        hintFormula: `${item.metric} = ${item.answer}`,
        hintExplanation: item.hint,
      });
    } else {
      const variant = Math.floor(Math.random() * 4);
      if (variant === 0) {
        const [r, h, l] = CONE_TRIPLETS[Math.floor(Math.random() * CONE_TRIPLETS.length)];
        setQuestion({
          topicTag: 'Right Circular Cone • √(r² + h²)',
          prompt: `r = ${r}, h = ${h} → l = ?`,
          subtext: 'Pythagorean triplet slant height',
          targetVal: l.toString(),
          hintTag: 'Cone Slant Height',
          hintFormula: `l = √(${r}² + ${h}²) = √(${r * r + h * h}) = ${l}`,
          hintExplanation: 'Recognize classic triplets (3-4-5, 5-12-13, 8-15-17, 7-24-25).',
        });
      } else if (variant === 1) {
        const [l, b, h, d] = CUBOID_TRIPLETS[Math.floor(Math.random() * CUBOID_TRIPLETS.length)];
        setQuestion({
          topicTag: 'Cuboid • √(l² + b² + h²)',
          prompt: `${l} × ${b} × ${h} → Diagonal = ?`,
          subtext: '3D space diagonal of cuboid',
          targetVal: d.toString(),
          hintTag: 'Cuboid 3D Diagonal',
          hintFormula: `d = √(${l}² + ${b}² + ${h}²) = √(${l * l + b * b + h * h}) = ${d}`,
          hintExplanation: 'Sum the squares of all 3 dimensions and take the square root.',
        });
      } else if (variant === 2) {
        const a = Math.floor(Math.random() * 9) + 2;
        const sub = Math.floor(Math.random() * 3);
        if (sub === 0) {
          const tsa = 6 * a * a;
          setQuestion({
            topicTag: 'Cube • TSA = 6a²',
            prompt: `a = ${a} → TSA = ?`,
            subtext: 'Total surface area of cube',
            targetVal: tsa.toString(),
            hintTag: 'Cube TSA',
            hintFormula: `TSA = 6 × ${a}² = 6 × ${a * a} = ${tsa}`,
            hintExplanation: 'Multiply a² by 6 (all 6 faces).',
          });
        } else if (sub === 1) {
          const lsa = 4 * a * a;
          setQuestion({
            topicTag: 'Cube • LSA = 4a²',
            prompt: `a = ${a} → LSA = ?`,
            subtext: 'Lateral surface area (4 walls)',
            targetVal: lsa.toString(),
            hintTag: 'Cube LSA',
            hintFormula: `LSA = 4 × ${a}² = 4 × ${a * a} = ${lsa}`,
            hintExplanation: 'Multiply a² by 4 (4 vertical faces).',
          });
        } else {
          const vol = a * a * a;
          setQuestion({
            topicTag: 'Cube • Volume = a³',
            prompt: `a = ${a} → Volume = ?`,
            subtext: 'Volume of cube',
            targetVal: vol.toString(),
            hintTag: 'Cube Volume',
            hintFormula: `V = ${a}³ = ${vol}`,
            hintExplanation: 'Recall cube values directly.',
          });
        }
      } else {
        const r = Math.random() > 0.5 ? 7 : 14;
        const type = Math.floor(Math.random() * 2);
        if (type === 0) {
          const ans = 3 * 22 * (r / 7) * r;
          setQuestion({
            topicTag: 'Solid Hemisphere • π = 22/7',
            prompt: `r = ${r} → TSA = ?`,
            subtext: 'TSA = 3πr² (with flat circular base)',
            targetVal: ans.toString(),
            hintTag: 'Hemisphere TSA',
            hintFormula: `3 × (22/7) × ${r} × ${r} = ${ans}`,
            hintExplanation: 'Solid Hemisphere TSA is 3πr², NOT 2πr².',
          });
        } else {
          const h = Math.floor(Math.random() * 8) + 3;
          const ans = 2 * 22 * (r / 7) * h;
          setQuestion({
            topicTag: 'Right Cylinder • π = 22/7',
            prompt: `r = ${r}, h = ${h} → CSA = ?`,
            subtext: 'Curved surface area = 2πrh',
            targetVal: ans.toString(),
            hintTag: 'Cylinder CSA',
            hintFormula: `2 × (22/7) × ${r} × ${h} = ${ans}`,
            hintExplanation: 'Cancel 7 with r first: 2πr = 44 (r=7) or 88 (r=14), then × h.',
          });
        }
      }
    }

    setInputVal('');
    setShowHint(false);
    setStartTime(Date.now());
    if (mode === 'calc') {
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
      expression: `${question.topicTag} | ${question.prompt}`,
      userValue: clean,
      correctValue: question.targetVal,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'mensuration',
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
      expression: `${question.topicTag} | ${question.prompt}`,
      userValue: choice,
      correctValue: question.targetVal,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'mensuration',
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
      accent="lime"
      controls={
        <div className="w-full flex justify-center">
          <SegmentedControl<MensurationMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'Formula Recall', value: 'recall' },
              { label: 'Fast Calc', value: 'calc' },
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
      hintButtonLabel="Formula Hint [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      {mode === 'calc' ? (
        <NumericAnswerRow
          inputRef={inputRef}
          value={inputVal}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onSubmit={() => handleNumericSubmit(inputVal)}
          placeholder="Answer"
          maxLength={6}
          isError={isError}
          accent="lime"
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
                      : 'bg-lime-500/10 hover:bg-lime-500/20 border-lime-500/30 hover:border-lime-400/60 text-lime-200 hover:text-white'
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
