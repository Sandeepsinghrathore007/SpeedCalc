import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { useGameStore } from '../../../store/useGameStore';

type TsdMode = 'conversion' | 'boats' | 'shortcuts' | 'mixed';

interface TsdQuestion {
  topicTag: string;
  prompt: string;
  subtext: string;
  targetVal: string;
  unitHint: string;
  hintTag: string;
  hintFormula: string;
  hintExplanation: string;
}

const PCT_SHORTCUT_PAIRS = [
  { inc: 25, dec: 20 },
  { inc: 100, dec: 50 },
  { inc: 150, dec: 60 },
  { inc: 300, dec: 75 },
  { inc: 400, dec: 80 },
  { dec: 20, inc: 25 },
  { dec: 50, inc: 100 },
  { dec: 60, inc: 150 },
  { dec: 75, inc: 300 },
];

const CLEAN_AVG_PAIRS: [number, number, number][] = [
  [30, 60, 40],
  [20, 30, 24],
  [40, 60, 48],
  [60, 120, 80],
  [10, 15, 12],
  [15, 30, 20],
  [40, 120, 60],
  [12, 24, 16],
];

export const TsdModule: React.FC = () => {
  const [mode, setMode] = useState<TsdMode>('conversion');
  const [question, setQuestion] = useState<TsdQuestion | null>(null);
  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    let pickMode = mode;
    if (mode === 'mixed') {
      const modes: Exclude<TsdMode, 'mixed'>[] = ['conversion', 'boats', 'shortcuts'];
      pickMode = modes[Math.floor(Math.random() * modes.length)];
    }

    if (pickMode === 'conversion') {
      const toMs = Math.random() > 0.5;
      const k = Math.floor(Math.random() * 12) + 1;
      const kmh = k * 18;
      const ms = k * 5;
      if (toMs) {
        setQuestion({
          topicTag: 'Unit Conversion • × 5/18',
          prompt: `${kmh} km/hr = ? m/s`,
          subtext: 'Divide by 18, then multiply by 5',
          targetVal: ms.toString(),
          unitHint: 'm/s',
          hintTag: 'Unit Conversion (km/hr → m/s)',
          hintFormula: `${kmh} × (5 / 18) = ${k} × 5 = ${ms} m/s`,
          hintExplanation: 'Divide km/hr by 18 first, then multiply by 5.',
        });
      } else {
        setQuestion({
          topicTag: 'Unit Conversion • × 18/5',
          prompt: `${ms} m/s = ? km/hr`,
          subtext: 'Divide by 5, then multiply by 18',
          targetVal: kmh.toString(),
          unitHint: 'km/hr',
          hintTag: 'Unit Conversion (m/s → km/hr)',
          hintFormula: `${ms} × (18 / 5) = ${k} × 18 = ${kmh} km/hr`,
          hintExplanation: 'Divide m/s by 5 first, then multiply by 18.',
        });
      }
    } else if (pickMode === 'boats') {
      const stream = Math.floor(Math.random() * 8) + 2;
      const boat = stream + Math.floor(Math.random() * 14) + 4;
      const down = boat + stream;
      const up = boat - stream;
      const askBoat = Math.random() > 0.45;

      if (askBoat) {
        setQuestion({
          topicTag: 'Boats & Streams • (D + U) ÷ 2',
          prompt: `Down ${down}, Up ${up} → Boat = ?`,
          subtext: 'Find speed of boat in still water (km/hr)',
          targetVal: boat.toString(),
          unitHint: 'km/hr',
          hintTag: 'Still Water Speed',
          hintFormula: `Boat = (${down} + ${up}) / 2 = ${down + up} / 2 = ${boat}`,
          hintExplanation: 'Average of downstream and upstream speeds gives speed in still water.',
        });
      } else {
        setQuestion({
          topicTag: 'Boats & Streams • (D − U) ÷ 2',
          prompt: `Down ${down}, Up ${up} → Stream = ?`,
          subtext: 'Find speed of stream (km/hr)',
          targetVal: stream.toString(),
          unitHint: 'km/hr',
          hintTag: 'Stream Speed',
          hintFormula: `Stream = (${down} − ${up}) / 2 = ${down - up} / 2 = ${stream}`,
          hintExplanation: 'Half the difference of downstream and upstream speeds gives stream speed.',
        });
      }
    } else {
      const variant = Math.floor(Math.random() * 3);
      if (variant === 0) {
        const [a, b, avg] = CLEAN_AVG_PAIRS[Math.floor(Math.random() * CLEAN_AVG_PAIRS.length)];
        setQuestion({
          topicTag: 'Equal Distance • 2ab ÷ (a + b)',
          prompt: `${a} & ${b} km/hr → Avg = ?`,
          subtext: 'Find average speed for equal distances',
          targetVal: avg.toString(),
          unitHint: 'km/hr',
          hintTag: 'Average Speed (Equal Distance)',
          hintFormula: `Avg = (2 × ${a} × ${b}) / (${a} + ${b}) = ${2 * a * b} / ${a + b} = ${avg}`,
          hintExplanation: 'When two legs cover equal distance, average speed is 2ab / (a + b).',
        });
      } else if (variant === 1) {
        let s1 = (Math.floor(Math.random() * 6) + 4) * 10; // 40..90
        const s2 = (Math.floor(Math.random() * 5) + 2) * 10; // 20..60
        const opposite = Math.random() > 0.5;
        if (!opposite && s1 === s2) {
          s1 += 10; // prevent 0 relative speed & 0/0 NaN
        }
        const rel = opposite ? s1 + s2 : Math.abs(s1 - s2);
        const dist = rel * (Math.floor(Math.random() * 4) + 2);
        const time = dist / rel;

        setQuestion({
          topicTag: opposite ? 'Opposite Dir • S₁ + S₂' : 'Same Dir • |S₁ − S₂|',
          prompt: `${dist} km @ ${s1} & ${s2} → t = ?`,
          subtext: 'Time to meet / catch up (in hours)',
          targetVal: time.toString(),
          unitHint: 'hrs',
          hintTag: 'Meeting Time & Relative Speed',
          hintFormula: `Rel Speed = ${rel} km/hr  |  Time = ${dist} / ${rel} = ${time} hr`,
          hintExplanation: opposite
            ? 'Opposite direction: relative speed adds (S₁ + S₂).'
            : 'Same direction: relative speed subtracts |S₁ − S₂|.',
        });
      } else {
        const item = PCT_SHORTCUT_PAIRS[Math.floor(Math.random() * PCT_SHORTCUT_PAIRS.length)];
        const isInc = Math.random() > 0.5;
        if (isInc) {
          setQuestion({
            topicTag: 'Constant Distance • x ÷ (100 + x)',
            prompt: `Speed ↑ ${item.inc}% → Time ↓ ?%`,
            subtext: 'Percentage decrease in time',
            targetVal: item.dec.toString(),
            unitHint: '%',
            hintTag: 'Speed ↑ → Time ↓ Formula',
            hintFormula: `Time ↓ = [${item.inc} / (100 + ${item.inc})] × 100 = ${item.dec}%`,
            hintExplanation: 'When speed increases by x%, time decreases by x/(100+x) × 100%.',
          });
        } else {
          setQuestion({
            topicTag: 'Constant Distance • x ÷ (100 − x)',
            prompt: `Speed ↓ ${item.dec}% → Time ↑ ?%`,
            subtext: 'Percentage increase in time',
            targetVal: item.inc.toString(),
            unitHint: '%',
            hintTag: 'Speed ↓ → Time ↑ Formula',
            hintFormula: `Time ↑ = [${item.dec} / (100 − ${item.dec})] × 100 = ${item.inc}%`,
            hintExplanation: 'When speed decreases by x%, time increases by x/(100−x) × 100%.',
          });
        }
      }
    }

    setInputVal('');
    setShowHint(false);
    setStartTime(Date.now());
    setTimeout(() => inputRef.current?.focus(), 50);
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

  const handleSubmit = (valToTest: string) => {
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
      module: 'tsd',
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
    const nextVal = e.target.value.replace(/[^0-9]/g, '');
    setInputVal(nextVal);
    if (question && nextVal === question.targetVal) {
      handleSubmit(nextVal);
    }
  };

  return (
    <DrillShell
      accent="orange"
      controls={
        <div className="w-full flex justify-center">
          <SegmentedControl<TsdMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'km/hr ⇄ m/s', value: 'conversion' },
              { label: 'Boats', value: 'boats' },
              { label: 'Avg & Rel', value: 'shortcuts' },
              { label: 'Mixed', value: 'mixed' },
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
      hintButtonLabel="TSD Formula [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      <NumericAnswerRow
        inputRef={inputRef}
        value={inputVal}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onSubmit={() => handleSubmit(inputVal)}
        placeholder={question?.unitHint || 'Answer'}
        maxLength={5}
        isError={isError}
        accent="orange"
      />
    </DrillShell>
  );
};
