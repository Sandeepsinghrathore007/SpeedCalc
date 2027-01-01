import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { CUBES_DATA } from '../../../utils/formulas';

type CubeMode = 'cubes' | 'roots' | 'mixed';
type CubeRange = '15' | '30' | 'custom';

export const CubesModule: React.FC = () => {
  const [mode, setMode] = useState<CubeMode>('cubes');
  const [range, setRange] = useState<CubeRange>('30');
  const [customMin, setCustomMin] = useState(1);
  const [customMax, setCustomMax] = useState(30);
  const [question, setQuestion] = useState<{
    prompt: string;
    subtext: string;
    targetVal: string;
    n: number;
    cube: number;
    unit: number;
    isRoot: boolean;
  } | null>(null);

  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    let n: number;
    let cube: number;
    let unit: number;

    if (range === 'custom') {
      const minN = Math.max(1, customMin);
      const maxN = Math.max(minN, customMax);
      n = Math.floor(Math.random() * (maxN - minN + 1)) + minN;
      cube = n * n * n;
      unit = cube % 10;
    } else {
      const pool = range === '15' ? CUBES_DATA.slice(0, 15) : CUBES_DATA;
      const item = pool[Math.floor(Math.random() * pool.length)];
      n = item.n;
      cube = item.cube;
      unit = item.unit;
    }

    const isRoot = mode === 'roots' || (mode === 'mixed' && Math.random() > 0.5);

    if (isRoot) {
      setQuestion({
        prompt: `∛${cube} = ?`,
        subtext: 'Unit digit invariant mapping law',
        targetVal: n.toString(),
        n,
        cube,
        unit,
        isRoot: true,
      });
    } else {
      setQuestion({
        prompt: `${n}³ = ?`,
        subtext: 'Mental power expansion & cube anchors',
        targetVal: cube.toString(),
        n,
        cube,
        unit,
        isRoot: false,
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
      module: 'cubes',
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
      accent="blue"
      controls={
        <>
          <SegmentedControl<CubeMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'N³ Cubes', value: 'cubes' },
              { label: '∛X Roots', value: 'roots' },
              { label: 'Mixed', value: 'mixed' },
            ]}
          />

          <SegmentedControl<CubeRange>
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { label: '1 to 15', value: '15' },
              { label: '1 to 30', value: '30' },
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
            minBound={1}
            maxBound={100}
            label="Cubes Range"
          />
        ) : null
      }
      topicTag={question?.isRoot ? 'Cube Root Recall' : 'Cubes Drill'}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag="Cube Unit Digit Invariant Law"
      hintFormula={
        question
          ? question.isRoot
            ? `Last digit ${question.unit} in cube maps uniquely to root ending in ${question.n % 10}`
            : `${question.n}³ = ${question.cube} (Ends in ${question.unit})`
          : undefined
      }
      hintExplanation="Digits 1, 4, 5, 6, 9 retain their unit digit in cubes. Only 2 ⇄ 8 and 3 ⇄ 7 swap!"
      hintButtonLabel="Unit Digit Trick [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      <NumericAnswerRow
        inputRef={inputRef}
        value={inputVal}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onSubmit={() => handleSubmit(inputVal)}
        placeholder="Answer"
        maxLength={5}
        isError={isError}
        accent="blue"
      />
    </DrillShell>
  );
};
