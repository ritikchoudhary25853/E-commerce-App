import { LoaderCircle } from 'lucide-react';

const variants = {
  primary:
    'bg-brand-700 text-white hover:bg-brand-600 shadow-sm hover:shadow-lift dark:bg-brand-600 dark:hover:bg-brand-500',
  secondary:
    'border border-slate-200 bg-white text-slate-800 hover:border-brand-500 hover:text-brand-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-brand-500',
  accent: 'bg-ember-500 text-white hover:bg-ember-600 shadow-sm',
  ghost: 'text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-800',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const sizes = {
  sm: 'h-9 gap-2 px-3 text-sm',
  md: 'h-11 gap-2.5 px-4 text-sm',
  lg: 'h-12 gap-3 px-5 text-base',
  icon: 'h-10 w-10 justify-center p-0',
};

export default function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  loading = false,
  type = 'button',
  disabled = false,
  as: Component = 'button',
  ...props
}) {
  const componentProps =
    Component === 'button'
      ? {
          type,
          disabled: disabled || loading,
        }
      : {
          'aria-disabled': disabled || loading ? 'true' : undefined,
        };

  return (
    <Component
      className={`focus-ring inline-flex items-center justify-center rounded-lg font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...componentProps}
      {...props}
    >
      {loading ? <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" /> : null}
      {children}
    </Component>
  );
}
