import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ErrorState from '../components/common/ErrorState.jsx';
import { ProductGridSkeleton } from '../components/common/Skeletons.jsx';
import CategoryStrip from '../components/home/CategoryStrip.jsx';
import Hero from '../components/home/Hero.jsx';
import Newsletter from '../components/home/Newsletter.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { productService } from '../services/productService.js';
import { usePageMeta } from '../utils/seo.js';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  usePageMeta('Home', 'Shop featured products, trending picks, and popular categories.');

  useEffect(() => {
    let active = true;

    async function loadHome() {
      setLoading(true);
      setError('');

      try {
        const [productData, categoryData] = await Promise.all([
          productService.getProducts({ limit: 16 }),
          productService.getCategories(),
        ]);

        if (active) {
          setProducts(productData.products || []);
          setCategories(categoryData || []);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadHome();

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <main className="container-shell py-10">
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      </main>
    );
  }

  const featuredProducts = products.slice(0, 8);
  const trendingProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <main>
      {loading ? (
        <section className="container-shell py-10">
          <ProductGridSkeleton count={4} />
        </section>
      ) : (
        <Hero products={products} />
      )}

      <section className="container-shell py-12">
        <SectionTitle eyebrow="Featured" title="Top picks for today" to="/products" />
        {loading ? <ProductGridSkeleton /> : <ProductGrid products={featuredProducts} />}
      </section>

      <CategoryStrip categories={categories} />

      <section className="container-shell py-12">
        <SectionTitle eyebrow="Trending" title="Customer favorites" to="/products?sort=rating" />
        {loading ? <ProductGridSkeleton /> : <ProductGrid products={trendingProducts} />}
      </section>

      <Newsletter />
    </main>
  );
}

function SectionTitle({ eyebrow, title, to }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      <Link className="hidden items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-600 sm:flex" to={to}>
        View more <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}
