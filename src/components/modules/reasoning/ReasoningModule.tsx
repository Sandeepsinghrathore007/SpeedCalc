import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { OPPOSITE_PAIRS } from '../../../utils/formulas';

type ReasoningMode = 'forward' | 'opposite' | 'reverse';
type ReasoningRange = 'all' | 'custom';

export const ReasoningModule: React.FC = () => {
  const [mode, setMode] = useState<ReasoningMode>('forward');
  const [range, setRange] = useState<ReasoningRange>('all');
  const [customMin, setCustomMin] = useState(1);
  const [customMax, setCustomMax] = useState(26);
  const [question, setQuestion] = useState<{
    prompt: string;
    subtext: string;
    targetVal: string;
    char: string;
    rank: number;
    opp: string;
  } | null>(null);

  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt } = useGameStore();

  const nextQuestion = useCallback(() => {
    let minRank = 1;
    let maxRank = 26;
    if (range === 'custom') {
      minRank = Math.max(1, customMin);
      maxRank = Math.max(minRank, Math.min(26, customMax));
    }
    const rank = Math.floor(Math.random() * (maxRank - minRank + 1)) + minRank;
    const code = rank + 64;
    const char = String.fromCharCode(code);
    const opp = OPPOSITE_PAIRS[char] || 'Z';

    if (mode === 'forward') {
      setQuestion({
        prompt: `${char} = ?`,
        subtext: 'Type the forward alphabet rank (1-26)',
        targetVal: rank.toString(),
        char,
        rank,
        opp,
      });
    } else if (mode === 'opposite') {
      setQuestion({
        prompt: `${char} ⇄ ?`,
        subtext: 'Type the opposite alphabet letter (Sum = 27)',
        targetVal: opp,
        char,
        rank,
        opp,
      });
    } else {
      // reverse
      const rev = 27 - rank;
      setQuestion({
        prompt: `${char} (Reverse) = ?`,
        subtext: 'Type the reverse alphabet rank (27 − N)',
        targetVal: rev.toString(),
        char,
        rank,
        opp,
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
    const clean = valToTest.trim().toUpperCase();
    if (!clean) return;

    const timeSpent = Math.max(0.1, (Date.now() - startTime) / 1000);
    const isCorrect = clean === question.targetVal.toUpperCase();

    recordAttempt(isCorrect, timeSpent, {
      expression: question.prompt,
      userValue: clean,
      correctValue: question.targetVal,
      timeSpent,
      errorCount: isCorrect ? 0 : 1,
      module: 'reasoning',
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
    const nextVal = e.target.value.toUpperCase();
    setInputVal(nextVal);
    if (question && nextVal === question.targetVal.toUpperCase()) {
      handleSubmit(nextVal);
    }
  };

  return (
    <DrillShell
      accent="fuchsia"
      controls={
        <>
          <SegmentedControl<ReasoningMode>
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { label: 'Forward (P→16)', value: 'forward' },
              { label: 'Opposites (H⇄S)', value: 'opposite' },
              { label: 'Reverse (27−N)', value: 'reverse' },
            ]}
          />

          <SegmentedControl<ReasoningRange>
            size="sm"
            value={range}
            onChange={setRange}
            options={[
              { label: 'A-Z (1-26)', value: 'all' },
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
            maxBound={26}
            label="Letter Ranks (1=A, 26=Z)"
          />
        ) : null
      }
      topicTag={
        mode === 'forward'
          ? 'Forward Rank'
          : mode === 'opposite'
          ? 'Opposite Pair'
          : 'Reverse Rank (27 − N)'
      }
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag="EJOTY Mnemonic & Reverse Law"
      hintFormula={
        question
          ? `E=5, J=10, O=15, T=20, Y=25 | ${question.char} is #${question.rank} | Opposite is ${question.opp}`
          : undefined
      }
      hintExplanation="Remember: Forward Rank + Reverse Rank = 27. Opposite pairs sum to 27!"
      hintButtonLabel="EJOTY Trick [H]"
      onToggleHint={() => setShowHint((p) => !p)}
      onSkip={nextQuestion}
    >
      <NumericAnswerRow
        inputRef={inputRef}
        value={inputVal}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onSubmit={() => handleSubmit(inputVal)}
        placeholder={mode === 'opposite' ? 'Letter' : 'Rank'}
        maxLength={3}
        inputMode={mode === 'opposite' ? 'text' : 'numeric'}
        uppercase
        isError={isError}
        accent="fuchsia"
      />
    </DrillShell>
  );
};
