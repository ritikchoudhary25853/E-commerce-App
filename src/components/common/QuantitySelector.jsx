import { Minus, Plus } from 'lucide-react';
import Button from './Button.jsx';

export default function QuantitySelector({ value, onChange, min = 1, max = 99 }) {
  const updateValue = (nextValue) => {
    onChange(Math.max(min, Math.min(Number(nextValue), max)));
  };

  return (
    <div className="inline-grid h-11 grid-cols-[2.75rem_3.25rem_2.75rem] overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <Button
        aria-label="Decrease quantity"
        className="rounded-none border-0"
        disabled={value <= min}
        onClick={() => updateValue(value - 1)}
        size="icon"
        variant="ghost"
      >
        <Minus aria-hidden="true" className="h-4 w-4" />
      </Button>
      <input
        aria-label="Quantity"
        className="w-full border-x border-slate-200 bg-transparent text-center text-sm font-bold outline-none dark:border-zinc-800"
        min={min}
        max={max}
        onChange={(event) => updateValue(event.target.value)}
        type="number"
        value={value}
      />
      <Button
        aria-label="Increase quantity"
        className="rounded-none border-0"
        disabled={value >= max}
        onClick={() => updateValue(value + 1)}
        size="icon"
        variant="ghost"
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
      </Button>
    </div>
  );
}
