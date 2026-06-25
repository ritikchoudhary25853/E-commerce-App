import { SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import ErrorState from '../components/common/ErrorState.jsx';
import { ProductGridSkeleton } from '../components/common/Skeletons.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { productService } from '../services/productService.js';
import { filterByPrice, sortProducts } from '../utils/filters.js';
import { usePageMeta } from '../utils/seo.js';

const PAGE_SIZE = 12;

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '3000');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(Number(searchParams.get('page') || 1));
  const debouncedSearch = useDebounce(search);

  usePageMeta('Products', 'Browse and filter products by search, category, price, and sorting.');

  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedSearch) params.set('search', debouncedSearch);
    if (category !== 'all') params.set('category', category);
    if (maxPrice !== '3000') params.set('maxPrice', maxPrice);
    if (sort !== 'newest') params.set('sort', sort);
    if (page > 1) params.set('page', String(page));

    setSearchParams(params, { replace: true });
  }, [category, debouncedSearch, maxPrice, page, setSearchParams, sort]);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError('');

      try {
        const [productData, categoryData] = await Promise.all([
          productService.getProducts({
            limit: 100,
            query: debouncedSearch,
            category: debouncedSearch ? '' : category,
          }),
          productService.getCategories(),
        ]);

        if (active) {
          let nextProducts = productData.products || [];

          if (debouncedSearch && category !== 'all') {
            nextProducts = nextProducts.filter((product) => product.category === category);
          }

          setProducts(nextProducts);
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

    loadProducts();

    return () => {
      active = false;
    };
  }, [category, debouncedSearch]);

  useEffect(() => {
    setPage(1);
  }, [category, debouncedSearch, maxPrice, sort]);

  const filteredProducts = useMemo(() => {
    return sortProducts(filterByPrice(products, maxPrice), sort);
  }, [maxPrice, products, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const visibleProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <main className="container-shell py-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">Catalog</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Shop products</h1>
          <p className="mt-2 text-slate-600 dark:text-zinc-400">
            Search, filter, sort, and compare products across the full storefront.
          </p>
        </div>
        <Button className="lg:hidden" onClick={() => setFiltersOpen(true)} variant="secondary">
          <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
          Filters
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
        <aside
          className={`surface fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto rounded-none p-5 transition lg:static lg:z-auto lg:block lg:w-auto lg:rounded-lg ${
            filtersOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <h2 className="font-black">Filters</h2>
            <Button aria-label="Close filters" onClick={() => setFiltersOpen(false)} size="icon" variant="ghost">
              <X aria-hidden="true" className="h-5 w-5" />
            </Button>
          </div>
          <div className="grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-bold">Search</span>
              <input
                className="field"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products"
                type="search"
                value={search}
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-bold">Category</span>
              <select className="field capitalize" onChange={(event) => setCategory(event.target.value)} value={category}>
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item.slug || item} value={item.slug || item}>
                    {(item.name || item).replaceAll('-', ' ')}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-bold">Max price: ${maxPrice}</span>
              <input
                className="accent-brand-700"
                max="3000"
                min="10"
                onChange={(event) => setMaxPrice(event.target.value)}
                step="10"
                type="range"
                value={maxPrice}
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-bold">Sort by</span>
              <select className="field" onChange={(event) => setSort(event.target.value)} value={sort}>
                <option value="newest">Newest arrivals</option>
                <option value="price-asc">Price low to high</option>
                <option value="price-desc">Price high to low</option>
                <option value="rating">Highest rated</option>
              </select>
            </label>
            <Button
              onClick={() => {
                setSearch('');
                setCategory('all');
                setMaxPrice('3000');
                setSort('newest');
              }}
              variant="secondary"
            >
              Reset filters
            </Button>
          </div>
        </aside>

        <section>
          <div className="mb-4 flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing <strong className="text-slate-950 dark:text-zinc-100">{visibleProducts.length}</strong> of{' '}
              <strong className="text-slate-950 dark:text-zinc-100">{filteredProducts.length}</strong> products
            </span>
            <span>Page {Math.min(page, totalPages)} of {totalPages}</span>
          </div>
          {loading ? <ProductGridSkeleton count={12} /> : null}
          {error ? <ErrorState message={error} onRetry={() => window.location.reload()} /> : null}
          {!loading && !error ? <ProductGrid products={visibleProducts} /> : null}
          {!loading && !error && filteredProducts.length ? (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button disabled={page <= 1} onClick={() => setPage((currentPage) => currentPage - 1)} variant="secondary">
                Previous
              </Button>
              <span className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold dark:border-zinc-800 dark:bg-zinc-900">
                {page}
              </span>
              <Button disabled={page >= totalPages} onClick={() => setPage((currentPage) => currentPage + 1)} variant="secondary">
                Next
              </Button>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
