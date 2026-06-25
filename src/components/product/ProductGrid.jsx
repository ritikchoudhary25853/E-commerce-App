import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="surface rounded-lg p-10 text-center">
        <h2 className="text-xl font-bold">No products found</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
          Try adjusting your search, category, or price filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
