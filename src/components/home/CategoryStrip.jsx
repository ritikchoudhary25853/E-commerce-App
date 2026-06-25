import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryStrip({ categories }) {
  return (
    <section className="container-shell py-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">
            Shop by category
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Popular aisles</h2>
        </div>
        <Link className="hidden items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-600 sm:flex" to="/products">
          View all <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.slice(0, 8).map((category) => (
          <Link
            className="surface group rounded-lg p-5 transition hover:-translate-y-1 hover:border-brand-500 hover:shadow-soft"
            key={category.slug || category}
            to={`/products?category=${category.slug || category}`}
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-lg font-black text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
              {(category.name || category).slice(0, 1)}
            </span>
            <h3 className="mt-4 text-lg font-bold capitalize text-slate-950 dark:text-zinc-50">
              {(category.name || category).replaceAll('-', ' ')}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Fresh arrivals, trusted picks, and fast checkout.
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
