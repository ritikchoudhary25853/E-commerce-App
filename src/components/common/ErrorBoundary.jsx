import { Component } from 'react';
import Button from './Button.jsx';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
          <section className="max-w-lg rounded-lg border border-slate-200 bg-white p-8 text-center shadow-soft dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-400">
              Storefront error
            </p>
            <h1 className="mt-3 text-3xl font-bold">Something unexpected happened.</h1>
            <p className="mt-3 text-slate-600 dark:text-zinc-400">
              Refresh the page to reload the storefront. Your cart and wishlist are saved locally.
            </p>
            <Button className="mt-6" onClick={() => window.location.reload()}>
              Reload page
            </Button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
