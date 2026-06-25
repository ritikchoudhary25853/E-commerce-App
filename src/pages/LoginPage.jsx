import { LogIn } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { usePageMeta } from '../utils/seo.js';

export default function LoginPage() {
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();

  usePageMeta('Login', 'Sign in to access your customer dashboard.');

  const handleChange = (event) => {
    setValues((currentValues) => ({ ...currentValues, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    try {
      login(values, location.state?.from?.pathname);
    } catch (error) {
      showToast({ title: 'Unable to sign in', message: error.message, type: 'error' });
    }
  };

  return (
    <AuthShell
      cta="Create account"
      ctaTo="/register"
      subtitle="Access your dashboard, saved addresses, orders, and wishlist."
      title="Welcome back"
    >
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field
          error={errors.email}
          label="Email"
          name="email"
          onChange={handleChange}
          placeholder="you@example.com"
          type="email"
          value={values.email}
        />
        <Field
          error={errors.password}
          label="Password"
          name="password"
          onChange={handleChange}
          placeholder="Enter your password"
          type="password"
          value={values.password}
        />
        <Button className="mt-2" size="lg" type="submit">
          <LogIn aria-hidden="true" className="h-5 w-5" />
          Sign in
        </Button>
      </form>
    </AuthShell>
  );
}

function validate(values) {
  const errors = {};

  if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function AuthShell({ title, subtitle, cta, ctaTo, children }) {
  return (
    <main className="container-shell grid min-h-[70vh] place-items-center py-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-900 md:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-gradient-to-br from-brand-700 to-slate-950 p-8 text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-100">CommerceHub account</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight">{title}</h1>
          <p className="mt-4 text-brand-50">{subtitle}</p>
          <p className="mt-8 text-sm text-brand-100">
            Demo auth is stored locally so you can register, sign in, and explore protected routes.
          </p>
        </div>
        <div className="p-6 sm:p-8">
          {children}
          <p className="mt-6 text-center text-sm text-slate-600 dark:text-zinc-400">
            Need a different flow?{' '}
            <Link className="font-bold text-brand-700 hover:text-brand-600 dark:text-brand-300" to={ctaTo}>
              {cta}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export function Field({ label, error, ...props }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold">{label}</span>
      <input className={`field ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`} {...props} />
      {error ? <span className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</span> : null}
    </label>
  );
}
