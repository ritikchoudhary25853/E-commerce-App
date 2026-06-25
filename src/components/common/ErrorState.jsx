import { RefreshCw } from 'lucide-react';
import Button from './Button.jsx';

export default function ErrorState({ title = 'Unable to load content', message, onRetry }) {
  return (
    <div className="surface rounded-lg p-8 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300">
        <RefreshCw aria-hidden="true" className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-zinc-400">
        {message || 'The store API did not respond. Please try again.'}
      </p>
      {onRetry ? (
        <Button className="mt-5" onClick={onRetry} variant="secondary">
          Retry
        </Button>
      ) : null}
    </div>
  );
}
