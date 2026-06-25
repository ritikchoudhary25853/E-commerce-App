import { Heart, Home, MapPin, Package, UserCircle } from 'lucide-react';
import { createElement } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { formatCurrency } from '../utils/currency.js';
import { usePageMeta } from '../utils/seo.js';

const orders = [
  { id: 'ORD-1094', date: 'Jun 18, 2026', status: 'Delivered', total: 129.97 },
  { id: 'ORD-1081', date: 'May 29, 2026', status: 'Shipped', total: 84.5 },
  { id: 'ORD-1046', date: 'Apr 11, 2026', status: 'Returned', total: 42.99 },
];

const addresses = [
  '221 Market Street, San Francisco, CA',
  '14 Garden Avenue, Austin, TX',
];

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { summary } = useCart();
  const { items } = useWishlist();

  usePageMeta('Dashboard', 'View your profile, order history, saved addresses, and wishlist overview.');

  return (
    <main className="container-shell py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-brand-700 dark:text-brand-400">Account</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">Customer dashboard</h1>
        </div>
        <Button onClick={logout} variant="secondary">
          Sign out
        </Button>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Metric icon={Package} label="Cart items" value={summary.count} />
        <Metric icon={Heart} label="Wishlist saves" value={items.length} />
        <Metric icon={Home} label="Lifetime orders" value={orders.length} />
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-6">
          <article className="surface rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                <UserCircle aria-hidden="true" className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-xl font-black">{user?.name}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{user?.email}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-zinc-500">
                  Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'today'}
                </p>
              </div>
            </div>
          </article>

          <article className="surface rounded-lg p-5">
            <div className="mb-4 flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-5 w-5 text-brand-700 dark:text-brand-300" />
              <h2 className="text-xl font-black">Saved addresses</h2>
            </div>
            <div className="grid gap-3">
              {addresses.map((address) => (
                <div className="rounded-lg border border-slate-200 p-4 text-sm dark:border-zinc-800" key={address}>
                  {address}
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="grid gap-6">
          <article className="surface rounded-lg p-5">
            <h2 className="text-xl font-black">Order history</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-slate-500 dark:text-zinc-500">
                  <tr>
                    <th className="py-3">Order</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-zinc-800">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="py-4 font-bold">{order.id}</td>
                      <td>{order.date}</td>
                      <td>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
                          {order.status}
                        </span>
                      </td>
                      <td className="text-right font-bold">{formatCurrency(order.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="surface rounded-lg p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black">Wishlist overview</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                  {items.length ? `${items.length} saved products waiting for you.` : 'No saved products yet.'}
                </p>
              </div>
              <Link to="/wishlist">
                <Button variant="secondary">Open</Button>
              </Link>
            </div>
            {items.length ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {items.slice(0, 4).map((item) => (
                  <Link
                    className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 hover:border-brand-500 dark:border-zinc-800"
                    key={item.id}
                    to={`/products/${item.id}`}
                  >
                    <img alt={item.title} className="h-14 w-14 rounded-lg bg-slate-100 object-contain p-1 dark:bg-zinc-800" src={item.thumbnail} />
                    <span className="line-clamp-2 text-sm font-bold">{item.title}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </article>
        </div>
      </section>
    </main>
  );
}

function Metric({ icon, label, value }) {
  return (
    <article className="surface rounded-lg p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-zinc-500">{label}</p>
          <p className="mt-2 text-3xl font-black">{value}</p>
        </div>
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200">
          {createElement(icon, { 'aria-hidden': 'true', className: 'h-6 w-6' })}
        </span>
      </div>
    </article>
  );
}
