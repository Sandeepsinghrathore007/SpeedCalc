import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { FRACTIONS_DATA } from '../../../utils/formulas';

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
    <DrillShell
      accent="rose"
      controls={
        <>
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
              { label: 'All (1/2-1/30)', value: 'all' },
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
            maxBound={30}
            label="Denominators"
          />
        ) : null
      }
      topicTag={question?.isPctToFrac ? '% → Fraction' : 'Fraction → %'}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag="Fraction ⇄ Percentage Bridge"
      hintFormula={question ? `${question.fraction} = ${question.pctStr}` : undefined}
      hintExplanation="Base unit anchor: Multiply or divide the fundamental fraction by unit factor to derive rapidly."
      hintButtonLabel="Fraction Rule [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      <NumericAnswerRow
        inputRef={inputRef}
        value={inputVal}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onSubmit={() => handleSubmit(inputVal)}
        placeholder={question?.isPctToFrac ? 'e.g. 3/8' : 'e.g. 37.5'}
        maxLength={10}
        inputMode="text"
        isError={isError}
        accent="rose"
      />
    </DrillShell>
  );
};
