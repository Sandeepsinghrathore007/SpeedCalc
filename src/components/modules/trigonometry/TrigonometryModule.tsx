import React, { useState, useEffect, useCallback } from 'react';
import { DrillShell } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { useGameStore } from '../../../store/useGameStore';
import { TRIG_VALUES, TrigRow } from '../../../utils/formulas';

type TrigMode = 'basics' | 'quadrants' | 'radians';
type TrigFn = 'sin' | 'cos' | 'tan' | 'cot' | 'sec' | 'cosec';

interface TrigQuestion {
  topicTag: string;
  prompt: string;
  subtext: string;
  correctAnswer: string;
  options: string[];
  hintTag: string;
  hintFormula: string;
  hintExplanation: string;
}

const TRIG_FNS: TrigFn[] = ['sin', 'cos', 'tan', 'cot', 'sec', 'cosec'];

const ALL_VALUE_POOL = [
  '0', '1', '-1', '1/2', '-1/2', '√3/2', '-√3/2',
  '1/√2', '-1/√2', '√3', '-√3', '1/√3', '-1/√3',
  '2', '-2', '√2', '-√2', '2/√3', '-2/√3', 'undefined',
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: string, pool: string[]): string[] {
  const distractors = shuffle(pool.filter((v) => v !== correct)).slice(0, 3);
  return shuffle([correct, ...distractors]);
}

function getAstcHint(row: TrigRow, fn: TrigFn): { tag: string; formula: string; explanation: string } {
  const baseMap: Record<string, string> = {
    Q1: 'All functions (+)',
    Q2: 'Only sin & cosec (+)',
    Q3: 'Only tan & cot (+)',
    Q4: 'Only cos & sec (+)',
    Axis: 'Quadrant axis boundary (0°, 90°, 180°, 270°, 360°)',
  };

  let refNote = '';
  if (row.deg > 90 && row.deg < 180) refNote = `180° − ${180 - row.deg}°`;
  else if (row.deg > 180 && row.deg < 270) refNote = `180° + ${row.deg - 180}°`;
  else if (row.deg > 270 && row.deg < 360) refNote = `360° − ${360 - row.deg}°`;
  else refNote = `${row.deg}° (${row.rad})`;

  return {
    tag: `ASTC Rule • ${row.quadrant}`,
    formula: `${fn}(${row.deg}°) = ${row[fn]}  |  Ref: ${refNote}`,
    explanation: `${baseMap[row.quadrant] || ''}. Reciprocal pairs: sin ⇄ cosec, cos ⇄ sec, tan ⇄ cot.`,
  };
}

export const TrigonometryModule: React.FC = () => {
  const [mode, setMode] = useState<TrigMode>('basics');
  const [question, setQuestion] = useState<TrigQuestion | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    setWrongOption(null);

    if (mode === 'radians') {
      const pool = TRIG_VALUES.filter((r) => r.deg !== 0);
      const row = pool[Math.floor(Math.random() * pool.length)];
      const radToDeg = Math.random() > 0.5;

      if (radToDeg) {
        const degPool = pool.map((r) => `${r.deg}°`);
        setQuestion({
          topicTag: 'Radian → Degree • π = 180°',
          prompt: `${row.rad} = ?`,
          subtext: 'Select equivalent degree angle',
          correctAnswer: `${row.deg}°`,
          options: buildOptions(`${row.deg}°`, degPool),
          hintTag: 'Radian → Degree',
          hintFormula: `${row.rad} × (180° / π) = ${row.deg}°`,
          hintExplanation: 'Substitute π = 180° directly for instantaneous mental conversion.',
        });
      } else {
        const radPool = pool.map((r) => r.rad);
        setQuestion({
          topicTag: 'Degree → Radian • × π/180°',
          prompt: `${row.deg}° = ?`,
          subtext: 'Select equivalent radian value',
          correctAnswer: row.rad,
          options: buildOptions(row.rad, radPool),
          hintTag: 'Degree → Radian',
          hintFormula: `${row.deg}° × (π / 180°) = ${row.rad}`,
          hintExplanation: 'Divide angle by 180° and keep π in simplest fraction form.',
        });
      }
    } else {
      const rows = mode === 'basics'
        ? TRIG_VALUES.filter((r) => r.deg <= 90)
        : TRIG_VALUES;
      const row = rows[Math.floor(Math.random() * rows.length)];
      const fn = TRIG_FNS[Math.floor(Math.random() * TRIG_FNS.length)];
      const answer = row[fn];

      const valuePool = mode === 'basics'
        ? ALL_VALUE_POOL.filter((v) => !v.startsWith('-'))
        : ALL_VALUE_POOL;

      const hint = getAstcHint(row, fn);
      setQuestion({
        topicTag: `${row.quadrant} • ${row.rad}`,
        prompt: `${fn}(${row.deg}°) = ?`,
        subtext: mode === 'basics' ? 'Standard acute angle value' : `Quadrant value (${row.quadrant})`,
        correctAnswer: answer,
        options: buildOptions(answer, valuePool),
        hintTag: hint.tag,
        hintFormula: hint.formula,
        hintExplanation: hint.explanation,
      });
    }

    setShowHint(false);
    setStartTime(Date.now());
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

  const handleChoice = useCallback((choice: string) => {
    if (!question) return;
    const timeSpent = Math.max(0.1, (Date.now() - startTime) / 1000);
    const isCorrect = choice === question.correctAnswer;

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: choice,
      correctValue: question.correctAnswer,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'trigonometry',
    });

    if (isCorrect) {
      nextQuestion();
    } else {
      setWrongOption(choice);
      setTimeout(() => setWrongOption(null), 350);
    }
  }, [question, startTime, recordAttempt, nextQuestion]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (!question) return;

      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && question.options[idx]) {
        e.preventDefault();
        handleChoice(question.options[idx]);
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
  }, [question, handleChoice, nextQuestion]);

  return (
    <DrillShell
      accent="sky"
      controls={
        <div className="w-full flex justify-center">
          <SegmentedControl<TrigMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: '0°–90° Basics', value: 'basics' },
              { label: '0°–360° Quadrants', value: 'quadrants' },
              { label: 'Deg ⇄ Rad', value: 'radians' },
            ]}
          />
        </div>
      }
      topicTag={question?.topicTag}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag={question?.hintTag}
      hintFormula={question?.hintFormula}
      hintExplanation={question?.hintExplanation}
      hintButtonLabel="ASTC Rule [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      {question && (
        <div className="grid grid-cols-2 gap-2.5 w-full max-w-md">
          {question.options.map((opt, idx) => {
            const isWrong = wrongOption === opt;
            return (
              <button
                key={`${opt}-${idx}`}
                type="button"
                onClick={() => handleChoice(opt)}
                className={`py-2.5 sm:py-3 px-3.5 rounded-xl border font-mono font-bold text-sm sm:text-base flex items-center justify-center gap-2 active:scale-95 transition-all ${
                  isWrong
                    ? 'animate-shake bg-rose-950/60 border-rose-500 text-rose-300'
                    : 'bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/30 hover:border-sky-400/60 text-sky-200 hover:text-white'
                }`}
              >
                <span className="text-[10px] font-bold text-zinc-500 bg-white/[0.06] px-1.5 py-0.5 rounded">
                  {idx + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      )}
    </DrillShell>
  );
};
