import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { formatCurrency } from '../../utils/currency.js';
import Button from '../common/Button.jsx';
import Rating from '../common/Rating.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wished = isWishlisted(product.id);

  return (
    <article className="group surface flex h-full flex-col overflow-hidden rounded-lg transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <Link className="block bg-slate-100 dark:bg-zinc-800" to={`/products/${product.id}`}>
        <div className="aspect-square overflow-hidden">
          <img
            alt={product.title}
            className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
            loading="lazy"
            src={product.thumbnail}
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link to={`/products/${product.id}`}>
          <p className="text-xs font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">
            {product.category}
          </p>
          <h3 className="mt-2 line-clamp-2 min-h-11 text-base font-bold text-slate-950 transition group-hover:text-brand-700 dark:text-zinc-50 dark:group-hover:text-brand-300">
            {product.title}
          </h3>
        </Link>
        <div className="mt-3">
          <Rating value={product.rating || 0} />
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div>
            <p className="text-lg font-extrabold">{formatCurrency(product.price)}</p>
            <p className="text-xs text-slate-500 dark:text-zinc-500">{product.stock} in stock</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              onClick={() => toggleWishlist(product)}
              size="icon"
              variant={wished ? 'accent' : 'secondary'}
            >
              <Heart aria-hidden="true" className={`h-4 w-4 ${wished ? 'fill-current' : ''}`} />
            </Button>
            <Button aria-label="Add to cart" onClick={() => addToCart(product, 1)} size="icon">
              <ShoppingCart aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
