import { Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../../context/ToastContext.jsx';
import Button from '../common/Button.jsx';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast({
        title: 'Email needed',
        message: 'Please enter a valid email address.',
        type: 'error',
      });
      return;
    }

    showToast({
      title: 'Subscribed',
      message: 'Deal alerts and launch drops are on the way.',
    });
    setEmail('');
  };

  return (
    <section className="bg-brand-700 py-12 text-white dark:bg-brand-900">
      <div className="container-shell grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-100">Newsletter</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Get first access to better deals.</h2>
          <p className="mt-3 max-w-2xl text-brand-50">
            Weekly product drops, seasonal discounts, and handpicked recommendations for smarter shopping.
          </p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
          <input
            aria-label="Email address"
            className="field border-white/20 bg-white text-slate-950"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            type="email"
            value={email}
          />
          <Button className="shrink-0 bg-slate-950 hover:bg-slate-800" size="lg" type="submit">
            <Send aria-hidden="true" className="h-5 w-5" />
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
