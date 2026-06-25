import { ArrowRight, BadgeCheck, PackageCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';

export default function Hero({ products }) {
  const heroProducts = products.slice(0, 3);

  return (
    <section className="overflow-hidden bg-gradient-to-br from-brand-900 via-zinc-950 to-slate-900 text-white">
      <div className="container-shell grid min-h-[560px] items-center gap-10 py-12 lg:grid-cols-[1fr_0.9fr] lg:py-16">
        <div>
          <p className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-brand-50 ring-1 ring-white/15">
            Summer deals are live
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Everyday essentials, premium picks, and faster checkout.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-200 sm:text-lg">
            Discover curated products across beauty, tech, home, fashion, and groceries with a polished shopping flow from wishlist to cart.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} className="w-full sm:w-auto" size="lg" to="/products">
              Shop products <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Button>
            <Button
              as={Link}
              className="w-full bg-white/10 text-white hover:bg-white/20 sm:w-auto"
              size="lg"
              to="/wishlist"
              variant="ghost"
            >
              View wishlist
            </Button>
          </div>
          <div className="mt-10 grid gap-4 text-sm text-zinc-200 sm:grid-cols-3">
            {[
              {
                icon: <ShieldCheck aria-hidden="true" className="h-5 w-5 text-brand-200" />,
                text: 'Secure checkout flow',
              },
              {
                icon: <PackageCheck aria-hidden="true" className="h-5 w-5 text-brand-200" />,
                text: 'Fast order updates',
              },
              {
                icon: <BadgeCheck aria-hidden="true" className="h-5 w-5 text-brand-200" />,
                text: 'Verified product ratings',
              },
            ].map(({ icon, text }) => (
              <div className="flex items-center gap-3" key={text}>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">{icon}</span>
                <span className="font-semibold">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[360px]">
          <div className="absolute inset-0 rounded-[2rem] bg-white/10 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-4">
            {heroProducts.map((product, index) => (
              <Link
                className={`surface group rounded-lg bg-white/95 p-4 text-slate-900 shadow-soft transition hover:-translate-y-1 ${
                  index === 0 ? 'col-span-2' : ''
                }`}
                key={product.id}
                to={`/products/${product.id}`}
              >
                <div className={`${index === 0 ? 'h-56' : 'h-40'} rounded-lg bg-slate-100 p-4`}>
                  <img
                    alt={product.title}
                    className="h-full w-full object-contain transition group-hover:scale-105"
                    src={product.thumbnail}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-bold">{product.title}</p>
                    <p className="text-sm text-slate-500 capitalize">{product.category}</p>
                  </div>
                  <p className="font-black text-brand-700">${product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
