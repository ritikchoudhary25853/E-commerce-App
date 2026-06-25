import { PackageOpen, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import QuantitySelector from '../components/common/QuantitySelector.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/currency.js';
import { usePageMeta } from '../utils/seo.js';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, summary, clearCart } = useCart();
  usePageMeta('Cart', 'Review cart items, update quantities, and view order totals.');

  if (!items.length) {
    return (
      <main className="container-shell flex min-h-[60vh] items-center justify-center py-10">
        <section className="surface max-w-xl rounded-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
            <PackageOpen aria-hidden="true" className="h-7 w-7" />
          </div>
          <h1 className="mt-5 text-3xl font-black">Your cart is empty</h1>
          <p className="mt-3 text-slate-600 dark:text-zinc-400">
            Add a few products and your order summary will appear here.
          </p>
          <Link className="mt-6 inline-flex" to="/products">
            <Button>Start shopping</Button>
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container-shell py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">Checkout</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Shopping cart</h1>
        </div>
        <Button onClick={clearCart} variant="secondary">
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          Clear cart
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_24rem]">
        <section className="grid gap-4">
          {items.map((item) => (
            <article className="surface grid gap-4 rounded-lg p-4 sm:grid-cols-[7rem_1fr_auto] sm:items-center" key={item.id}>
              <Link className="aspect-square rounded-lg bg-slate-100 p-3 dark:bg-zinc-800" to={`/products/${item.id}`}>
                <img alt={item.title} className="h-full w-full object-contain" src={item.thumbnail} />
              </Link>
              <div>
                <Link className="font-black hover:text-brand-700 dark:hover:text-brand-300" to={`/products/${item.id}`}>
                  {item.title}
                </Link>
                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-500">{formatCurrency(item.price)} each</p>
                <div className="mt-4">
                  <QuantitySelector
                    max={item.stock || 99}
                    onChange={(quantity) => updateQuantity(item.id, quantity)}
                    value={item.quantity}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <p className="text-lg font-black">{formatCurrency(item.price * item.quantity)}</p>
                <Button onClick={() => removeFromCart(item.id)} size="sm" variant="ghost">
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                  Remove
                </Button>
              </div>
            </article>
          ))}
        </section>

        <aside className="surface h-fit rounded-lg p-5">
          <h2 className="text-xl font-black">Order summary</h2>
          <dl className="mt-5 grid gap-3 text-sm">
            <SummaryRow label="Subtotal" value={formatCurrency(summary.subtotal)} />
            <SummaryRow label="Estimated tax" value={formatCurrency(summary.tax)} />
            <SummaryRow label="Shipping" value={summary.shipping ? formatCurrency(summary.shipping) : 'Free'} />
            <div className="my-2 border-t border-slate-200 dark:border-zinc-800" />
            <SummaryRow strong label="Total" value={formatCurrency(summary.total)} />
          </dl>
          <Button className="mt-6 w-full" size="lg">
            Place order
          </Button>
          <p className="mt-3 text-xs text-slate-500 dark:text-zinc-500">
            Demo checkout only. Cart data is saved locally in your browser.
          </p>
        </aside>
      </div>
    </main>
  );
}

function SummaryRow({ label, value, strong = false }) {
  return (
    <div className={`flex items-center justify-between ${strong ? 'text-lg font-black' : 'text-slate-600 dark:text-zinc-400'}`}>
      <dt>{label}</dt>
      <dd className={strong ? '' : 'font-bold text-slate-950 dark:text-zinc-100'}>{value}</dd>
    </div>
  );
}
