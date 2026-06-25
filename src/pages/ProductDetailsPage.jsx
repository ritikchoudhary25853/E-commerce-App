import { Heart, ShoppingCart, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import ErrorState from '../components/common/ErrorState.jsx';
import QuantitySelector from '../components/common/QuantitySelector.jsx';
import Rating from '../components/common/Rating.jsx';
import { DetailSkeleton } from '../components/common/Skeletons.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import ProductImageGallery from '../components/product/ProductImageGallery.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { productService } from '../services/productService.js';
import { formatCurrency } from '../utils/currency.js';
import { usePageMeta } from '../utils/seo.js';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  usePageMeta(product?.title || 'Product Details', product?.description || 'View product details and reviews.');

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setError('');

      try {
        const data = await productService.getProductById(id);
        const related = await productService.getRelatedProducts(data.category, id);

        if (active) {
          setProduct(data);
          setRelatedProducts(related);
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

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="container-shell py-10">
        <DetailSkeleton />
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="container-shell py-10">
        <ErrorState message={error} onRetry={() => window.location.reload()} />
      </main>
    );
  }

  const wished = isWishlisted(product.id);

  return (
    <main className="container-shell py-8">
      <nav className="mb-6 text-sm text-slate-500 dark:text-zinc-400" aria-label="Breadcrumb">
        <Link className="hover:text-brand-700 dark:hover:text-brand-300" to="/products">
          Products
        </Link>{' '}
        / <span className="capitalize">{product.category}</span>
      </nav>

      <section className="grid gap-10 lg:grid-cols-[0.95fr_1fr]">
        <ProductImageGallery product={product} />
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">
            {product.brand || product.category}
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{product.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Rating count={product.reviews?.length || product.stock} size="lg" value={product.rating || 0} />
            <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
              {product.availabilityStatus || 'In stock'}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <p className="text-4xl font-black">{formatCurrency(product.price)}</p>
            {product.discountPercentage ? (
              <span className="mb-1 rounded-full bg-ember-500 px-3 py-1 text-sm font-bold text-white">
                {Math.round(product.discountPercentage)}% off
              </span>
            ) : null}
          </div>
          <p className="mt-5 leading-7 text-slate-600 dark:text-zinc-400">{product.description}</p>

          <div className="mt-8 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 sm:grid-cols-3">
            <InfoTile label="Shipping" value={product.shippingInformation || 'Fast dispatch'} />
            <InfoTile label="Warranty" value={product.warrantyInformation || 'Standard warranty'} />
            <InfoTile label="Returns" value={product.returnPolicy || '30 days'} />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <QuantitySelector max={product.stock || 99} onChange={setQuantity} value={quantity} />
            <Button className="flex-1" onClick={() => addToCart(product, quantity)} size="lg">
              <ShoppingCart aria-hidden="true" className="h-5 w-5" />
              Add to cart
            </Button>
            <Button onClick={() => toggleWishlist(product)} size="lg" variant={wished ? 'accent' : 'secondary'}>
              <Heart aria-hidden="true" className={`h-5 w-5 ${wished ? 'fill-current' : ''}`} />
              {wished ? 'Saved' : 'Wishlist'}
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-zinc-400">
            <Truck aria-hidden="true" className="h-5 w-5 text-brand-700 dark:text-brand-300" />
            Free shipping on carts over $75
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-black tracking-tight">Customer reviews</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {(product.reviews || []).slice(0, 3).map((review, index) => (
            <article className="surface rounded-lg p-5" key={`${review.reviewerEmail}-${index}`}>
              <Rating value={review.rating || 0} />
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-zinc-400">{review.comment}</p>
              <p className="mt-4 font-bold">{review.reviewerName}</p>
            </article>
          ))}
        </div>
      </section>

      {relatedProducts.length ? (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-black tracking-tight">Related products</h2>
          <ProductGrid products={relatedProducts} />
        </section>
      ) : null}
    </main>
  );
}

function InfoTile({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-zinc-500">{label}</p>
      <p className="mt-1 text-sm font-bold">{value}</p>
    </div>
  );
}
