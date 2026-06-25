import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { usePageMeta } from '../utils/seo.js';

export default function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested storefront page could not be found.');

  return (
    <main className="container-shell grid min-h-[60vh] place-items-center py-10">
      <section className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">404</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">This shelf is empty.</h1>
        <p className="mt-4 text-slate-600 dark:text-zinc-400">
          The page you are looking for does not exist or has moved.
        </p>
        <Link className="mt-6 inline-flex" to="/">
          <Button>Back to home</Button>
        </Link>
      </section>
    </main>
  );
}
