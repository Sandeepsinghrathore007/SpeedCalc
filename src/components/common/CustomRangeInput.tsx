import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, Check } from 'lucide-react';
import { clsx } from 'clsx';

interface CustomRangeInputProps {
  min: number;
  max: number;
  onApply: (min: number, max: number) => void;
  minBound?: number;
  maxBound?: number;
  label?: string;
}

export const CustomRangeInput: React.FC<CustomRangeInputProps> = ({
  min: initialMin,
  max: initialMax,
  onApply,
  minBound = 1,
  maxBound = 999,
  label = 'Custom Range',
}) => {
  const [minVal, setMinVal] = useState(initialMin.toString());
  const [maxVal, setMaxVal] = useState(initialMax.toString());

  useEffect(() => {
    setMinVal(initialMin.toString());
    setMaxVal(initialMax.toString());
  }, [initialMin, initialMax]);

  const handleApply = () => {
    let mn = parseInt(minVal, 10) || minBound;
    let mx = parseInt(maxVal, 10) || maxBound;
    mn = Math.max(minBound, Math.min(maxBound, mn));
    mx = Math.max(mn, Math.min(maxBound, mx));
    setMinVal(mn.toString());
    setMaxVal(mx.toString());
    onApply(mn, mx);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      handleApply();
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
      <div className="flex items-center gap-1.5 shrink-0">
        <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 shrink-0">
          {label}
        </span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <input
          type="number"
          value={minVal}
          onChange={(e) => setMinVal(e.target.value)}
          onKeyDown={handleKeyDown}
          min={minBound}
          max={maxBound}
          placeholder="Min"
          className="w-16 py-1 px-2 text-center text-xs font-mono font-bold bg-white/[0.06] border border-white/[0.12] rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20"
        />
        <span className="text-xs font-bold text-zinc-500">to</span>
        <input
          type="number"
          value={maxVal}
          onChange={(e) => setMaxVal(e.target.value)}
          onKeyDown={handleKeyDown}
          min={minBound}
          max={maxBound}
          placeholder="Max"
          className="w-16 py-1 px-2 text-center text-xs font-mono font-bold bg-white/[0.06] border border-white/[0.12] rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/20"
        />
        <button
          type="button"
          onClick={handleApply}
          className={clsx(
            'flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0',
            'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/30 hover:border-emerald-500/50'
          )}
        >
          <Check className="w-3 h-3" />
          <span>Apply</span>
        </button>
      </div>
    </div>
  );
};
