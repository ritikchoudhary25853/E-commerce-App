import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import Rating from '../components/common/Rating.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { formatCurrency } from '../utils/currency.js';
import { usePageMeta } from '../utils/seo.js';

export default function WishlistPage() {
  const { items, removeFromWishlist, moveToCart } = useWishlist();
  usePageMeta('Wishlist', 'Review saved products and move wishlist items to your cart.');

  if (!items.length) {
    return (
      <main className="container-shell flex min-h-[60vh] items-center justify-center py-10">
        <section className="surface max-w-xl rounded-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-200">
            <Heart aria-hidden="true" className="h-7 w-7" />
          </div>
          <h1 className="mt-5 text-3xl font-black">No wishlist items yet</h1>
          <p className="mt-3 text-slate-600 dark:text-zinc-400">
            Save products you like and move them to cart whenever you are ready.
          </p>
          <Link className="mt-6 inline-flex" to="/products">
            <Button>Explore products</Button>
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container-shell py-8">
      <div className="mb-6">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">Saved items</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Wishlist</h1>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article className="surface rounded-lg p-4" key={item.id}>
            <Link className="block aspect-[4/3] rounded-lg bg-slate-100 p-4 dark:bg-zinc-800" to={`/products/${item.id}`}>
              <img alt={item.title} className="h-full w-full object-contain" src={item.thumbnail} />
            </Link>
            <div className="mt-4">
              <Link className="text-lg font-black hover:text-brand-700 dark:hover:text-brand-300" to={`/products/${item.id}`}>
                {item.title}
              </Link>
              <div className="mt-2">
                <Rating value={item.rating || 0} />
              </div>
              <p className="mt-3 text-xl font-black">{formatCurrency(item.price)}</p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button className="flex-1" onClick={() => moveToCart(item)}>
                  <ShoppingCart aria-hidden="true" className="h-4 w-4" />
                  Move to cart
                </Button>
                <Button onClick={() => removeFromWishlist(item.id)} variant="secondary">
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                  Remove
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
