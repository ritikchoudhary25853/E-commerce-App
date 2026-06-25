import { LoaderCircle } from 'lucide-react';

export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-sm font-semibold text-brand-700 dark:text-brand-400">
      <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
      <span>{label}</span>
    </div>
  );
}
