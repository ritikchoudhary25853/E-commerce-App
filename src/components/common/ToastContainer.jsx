import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import Button from './Button.jsx';

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

const styles = {
  success: 'border-brand-200 bg-brand-50 text-brand-900 dark:border-brand-900 dark:bg-brand-950/60 dark:text-brand-100',
  error: 'border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/60 dark:text-red-100',
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-100',
};

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || icons.success;

        return (
          <div
            className={`flex items-start gap-3 rounded-lg border p-4 shadow-soft ${styles[toast.type] || styles.success}`}
            key={toast.id}
            role="status"
          >
            <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{toast.title}</p>
              {toast.message ? <p className="mt-1 text-sm opacity-80">{toast.message}</p> : null}
            </div>
            <Button
              aria-label="Dismiss notification"
              className="h-7 w-7 rounded-md p-0"
              onClick={() => onDismiss(toast.id)}
              size="icon"
              variant="ghost"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        );
      })}
    </div>
  );
}
