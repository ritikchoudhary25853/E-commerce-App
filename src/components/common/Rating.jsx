import { Star } from 'lucide-react';

export default function Rating({ value = 0, count, size = 'sm' }) {
  const rounded = Math.round(value);
  const iconSize = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <div className="flex items-center gap-2" aria-label={`Rated ${value} out of 5`}>
      <div className="flex items-center gap-0.5 text-amber-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            aria-hidden="true"
            className={`${iconSize} ${index < rounded ? 'fill-current' : 'fill-none text-slate-300 dark:text-zinc-600'}`}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-slate-700 dark:text-zinc-300">{value.toFixed(1)}</span>
      {count ? <span className="text-sm text-slate-500 dark:text-zinc-500">({count})</span> : null}
    </div>
  );
}
