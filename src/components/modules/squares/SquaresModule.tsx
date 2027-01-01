import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { getSquareHint } from '../../../utils/formulas';

type SquareMode = 'squares' | 'roots' | 'mixed';
type SquareRange = '25' | '40' | 'custom';

export const SquaresModule: React.FC = () => {
  const [mode, setMode] = useState<SquareMode>('squares');
  const [range, setRange] = useState<SquareRange>('40');
  const [customMin, setCustomMin] = useState(1);
  const [customMax, setCustomMax] = useState(60);
  const [question, setQuestion] = useState<{
    prompt: string;
    subtext: string;
    targetVal: string;
    num: number;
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
    let maxN: number;
    let minN: number;
    if (range === 'custom') {
      minN = Math.max(2, customMin);
      maxN = Math.max(minN, customMax);
    } else {
      minN = 2;
      maxN = range === '25' ? 25 : 40;
    }
    // pick random number minN..maxN
    const n = Math.floor(Math.random() * (maxN - minN + 1)) + minN;
    const isRoot = mode === 'roots' || (mode === 'mixed' && Math.random() > 0.5);

    if (isRoot) {
      setQuestion({
        prompt: `√${n * n} = ?`,
        subtext: 'Mental root identification & unit digit law',
        targetVal: n.toString(),
        num: n,
        isRoot: true,
      });
    } else {
      setQuestion({
        prompt: `${n}² = ?`,
        subtext: 'Mental base expansion or ending in 5 trick',
        targetVal: (n * n).toString(),
        num: n,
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
      module: 'squares',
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

  const hint = question ? getSquareHint(question.num) : null;

  return (
    <DrillShell
      accent="violet"
      controls={
        <>
          <SegmentedControl<SquareMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'N² Squares', value: 'squares' },
              { label: '√X Roots', value: 'roots' },
              { label: 'Mixed', value: 'mixed' },
            ]}
          />

          <SegmentedControl<SquareRange>
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { label: '1 to 25', value: '25' },
              { label: '1 to 40', value: '40' },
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
            maxBound={200}
            label="Squares Range"
          />
        ) : null
      }
      topicTag={question?.isRoot ? 'Square Root Recall' : 'Squares Drill'}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag={hint?.tag}
      hintFormula={hint?.formula}
      hintExplanation={hint?.explanation}
      hintButtonLabel="Mental Trick [H]"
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
        accent="violet"
      />
    </DrillShell>
  );
};
