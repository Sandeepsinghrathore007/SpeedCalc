import React, { useState, useEffect, useRef, useCallback } from 'react';
import { DrillShell, NumericAnswerRow } from '../../common/DrillShell';
import { SegmentedControl } from '../../common/SegmentedControl';
import { CustomRangeInput } from '../../common/CustomRangeInput';
import { useGameStore } from '../../../store/useGameStore';
import { getTableHint } from '../../../utils/formulas';
import { OperationType, ArithmeticMode } from '../../../types';
import { useGridStore } from '../../../store/useGridStore';

interface ArithmeticFlashcardProps {
  operation: OperationType;
}

export const ArithmeticFlashcard: React.FC<ArithmeticFlashcardProps> = ({ operation }) => {
  const { arithmeticMode, setArithmeticMode, customRange } = useGridStore();
  const [range, setRange] = useState<string>('teens');
  const [customMin, setCustomMin] = useState(customRange?.min ?? 1);
  const [customMax, setCustomMax] = useState(customRange?.max ?? 50);
  const [question, setQuestion] = useState<{
    prompt: string;
    subtext: string;
    targetVal: string;
    num1: number;
    num2: number;
    hintTag: string;
    hintFormula: string;
    hintExplanation: string;
  } | null>(null);

  const [inputVal, setInputVal] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState('0.0s');
  const [isError, setIsError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { recordAttempt } = useGameStore();

  const opSign = operation === 'multiply' ? '×' : operation === 'add' ? '+' : '−';

  const nextQuestion = useCallback(() => {
    let n1 = 0;
    let n2 = 0;

    if (operation === 'multiply') {
      if (range === 'custom') {
        // Randomly swap sides — 1-10 kabhi left, kabhi right
        const fixed = Math.floor(Math.random() * 10) + 1;
        const custom = Math.floor(Math.random() * (customMax - customMin + 1)) + customMin;
        if (Math.random() > 0.5) { n1 = fixed; n2 = custom; }
        else                      { n1 = custom; n2 = fixed; }
      } else if (range === 'single') {
        n1 = Math.floor(Math.random() * 8) + 2;
        n2 = Math.floor(Math.random() * 8) + 2;
      } else if (range === 'teens') {
        n1 = Math.floor(Math.random() * 9) + 11;
        n2 = Math.floor(Math.random() * 8) + 2;
      } else {
        // 1-30
        n1 = Math.floor(Math.random() * 20) + 11;
        n2 = Math.floor(Math.random() * 11) + 2;
      }
    } else if (operation === 'add') {
      if (range === 'custom') {
        // Randomly swap sides — 1-10 kabhi left, kabhi right
        const fixed = Math.floor(Math.random() * 10) + 1;
        const custom = Math.floor(Math.random() * (customMax - customMin + 1)) + customMin;
        if (Math.random() > 0.5) { n1 = fixed; n2 = custom; }
        else                      { n1 = custom; n2 = fixed; }
      } else if (range === 'single') {
        n1 = Math.floor(Math.random() * 8) + 2;
        n2 = Math.floor(Math.random() * 8) + 2;
      } else if (range === 'teens') {
        n1 = Math.floor(Math.random() * 9) + 11;
        n2 = Math.floor(Math.random() * 9) + 11;
      } else {
        // 2-digit (11-99)
        n1 = Math.floor(Math.random() * 70) + 15;
        n2 = Math.floor(Math.random() * 70) + 15;
      }
    } else {
      // subtraction (ensure n1 > n2)
      if (range === 'custom') {
        // n2 = custom range (larger number), subtract karta hai 1-10
        n2 = Math.floor(Math.random() * 10) + 1;
        n1 = Math.floor(Math.random() * (customMax - customMin + 1)) + customMin;
        if (n1 <= n2) n1 = n2 + Math.floor(Math.random() * 10) + 1;
      } else if (range === 'single') {
        n2 = Math.floor(Math.random() * 8) + 2;
        n1 = n2 + Math.floor(Math.random() * 9) + 2;
      } else if (range === 'teens') {
        n2 = Math.floor(Math.random() * 9) + 11;
        n1 = n2 + Math.floor(Math.random() * 15) + 3;
      } else {
        // 2-digit
        n2 = Math.floor(Math.random() * 50) + 15;
        n1 = n2 + Math.floor(Math.random() * 45) + 10;
      }
    }

    let target = 0;
    if (operation === 'multiply') target = n1 * n2;
    else if (operation === 'add') target = n1 + n2;
    else target = n1 - n2;

    const hint = getTableHint(n1, n2, operation);

    let subtext = '';
    if (operation === 'multiply') subtext = 'Tens split & merge or base expansion';
    else if (operation === 'add') subtext = 'Round base jump or left-to-right addition';
    else subtext = '10-complement subtraction or round base drop';

    setQuestion({
      prompt: `${n1} ${opSign} ${n2} = ?`,
      subtext,
      targetVal: target.toString(),
      num1: n1,
      num2: n2,
      hintTag: hint.tag,
      hintFormula: hint.formula,
      hintExplanation: hint.explanation,
    });

    setInputVal('');
    setShowHint(false);
    setStartTime(Date.now());
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [operation, range, opSign, customMin, customMax]);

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
      module: operation === 'multiply' ? 'multiplication' : operation === 'add' ? 'addition' : 'subtraction',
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

  const rangeOptions =
    operation === 'multiply'
      ? [
          { label: 'Single (2-9)', value: 'single' },
          { label: 'Teens (11-19)', value: 'teens' },
          { label: '1 to 30', value: '1-30' },
          { label: '⚙ Custom', value: 'custom' },
        ]
      : operation === 'add'
      ? [
          { label: 'Single (2-9)', value: 'single' },
          { label: 'Teens (11-19)', value: 'teens' },
          { label: '2-Digit (11-99)', value: '2-digit' },
          { label: '⚙ Custom', value: 'custom' },
        ]
      : [
          { label: 'Under 20', value: 'single' },
          { label: 'Teens Jump', value: 'teens' },
          { label: '2-Digit (11-99)', value: '2-digit' },
          { label: '⚙ Custom', value: 'custom' },
        ];

  const opLabel = operation === 'multiply' ? 'Multiplication' : operation === 'add' ? 'Addition' : 'Subtraction';

  return (
    <DrillShell
      accent={operation === 'multiply' ? 'emerald' : operation === 'add' ? 'sky' : 'orange'}
      controls={
        <>
          <SegmentedControl
            size="sm"
            value={range}
            onChange={setRange}
            options={rangeOptions}
          />

          <SegmentedControl<ArithmeticMode>
            size="sm"
            value={arithmeticMode}
            onChange={setArithmeticMode}
            options={[
              { label: '10×10 Grid', value: 'grid' },
              { label: 'Flashcard Drill', value: 'flashcard' },
            ]}
          />
        </>
      }
      extraControls={
        range === 'custom' ? (
          <div className="flex flex-col gap-1 w-full">
            <CustomRangeInput
              min={customMin}
              max={customMax}
              onApply={(min, max) => {
                setCustomMin(min);
                setCustomMax(max);
              }}
              minBound={1}
              maxBound={999}
              label={
                operation === 'multiply'
                  ? 'Table range (1–10 × custom)'
                  : operation === 'add'
                  ? 'Add range (1–10 + custom)'
                  : 'Subtract range (custom − 1–10)'
              }
            />
            <span className="text-[10px] text-zinc-500 px-2">
              {operation === 'multiply'
                ? '↳ e.g. min=11, max=15 → 1×11, 3×13, 7×15 …'
                : operation === 'add'
                ? '↳ e.g. min=20, max=50 → 4+23, 8+37 …'
                : '↳ e.g. min=20, max=30 → 25−3, 28−7 …'}
            </span>
          </div>
        ) : null
      }
      topicTag={`${opLabel} Flashcard`}
      prompt={question?.prompt || ''}
      subtext={question?.subtext}
      elapsed={elapsed}
      showHint={showHint}
      hintTag={question?.hintTag}
      hintFormula={question?.hintFormula}
      hintExplanation={question?.hintExplanation}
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
        maxLength={6}
        isError={isError}
        accent={operation === 'multiply' ? 'emerald' : operation === 'add' ? 'sky' : 'orange'}
      />
    </DrillShell>
  );
};
