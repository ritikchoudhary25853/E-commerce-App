import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Store,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/wishlist', label: 'Wishlist' },
];

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { summary } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  const submitSearch = (event) => {
    event.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setMobileOpen(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/92">
        <div className="container-shell flex h-20 items-center gap-4">
          <Link className="flex items-center gap-2 text-lg font-black tracking-tight text-brand-700 dark:text-brand-300" to="/">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-white">
              <Store aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>CommerceHub</span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-bold transition ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`
                }
                key={link.to}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <form className="relative ml-auto hidden min-w-0 flex-1 lg:block" onSubmit={submitSearch}>
            <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="field h-11 pl-11"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search phones, fragrances, groceries..."
              type="search"
              value={search}
            />
          </form>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Button aria-label="Toggle dark mode" onClick={toggleTheme} size="icon" variant="secondary">
              {isDark ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
            </Button>
            <Link className="relative hidden lg:block" to="/wishlist">
              <Button aria-label="Wishlist" size="icon" variant="secondary">
                <Heart aria-hidden="true" className="h-4 w-4" />
              </Button>
              {wishlistItems.length ? <Badge>{wishlistItems.length}</Badge> : null}
            </Link>
            <Link className="relative" to="/cart">
              <Button aria-label="Cart" size="icon" variant="secondary">
                <ShoppingCart aria-hidden="true" className="h-4 w-4" />
              </Button>
              {summary.count ? <Badge>{summary.count}</Badge> : null}
            </Link>
            {isAuthenticated ? (
              <>
                <Link className="hidden lg:block" to="/dashboard">
                  <Button aria-label="Dashboard" size="icon" variant="secondary">
                    <LayoutDashboard aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </Link>
                <Button aria-label="Sign out" className="hidden lg:inline-flex" onClick={logout} size="icon" variant="ghost">
                  <LogOut aria-hidden="true" className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Link className="hidden lg:block" to="/login">
                <Button variant="primary">
                  <User aria-hidden="true" className="h-4 w-4" />
                  Sign in
                </Button>
              </Link>
            )}
            <Button aria-label="Open menu" className="lg:hidden" onClick={() => setMobileOpen(true)} size="icon" variant="secondary">
              <Menu aria-hidden="true" className="h-5 w-5" />
            </Button>
          </div>
        </div>
        {mobileOpen ? (
          <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 lg:hidden">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-black">Menu</span>
              <Button aria-label="Close menu" onClick={() => setMobileOpen(false)} size="icon" variant="ghost">
                <X aria-hidden="true" className="h-5 w-5" />
              </Button>
            </div>
            <form className="relative mb-4" onSubmit={submitSearch}>
              <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="field h-11 pl-11"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products"
                type="search"
                value={search}
              />
            </form>
            <nav className="grid gap-2">
              {[...navLinks, { to: '/cart', label: 'Cart' }, { to: '/dashboard', label: 'Dashboard' }].map((link) => (
                <Link
                  className="rounded-lg px-3 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  key={link.to}
                  onClick={() => setMobileOpen(false)}
                  to={link.to}
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <Button className="mt-2" onClick={logout} variant="secondary">
                  <LogOut aria-hidden="true" className="h-4 w-4" />
                  Sign out
                </Button>
              ) : (
                <Link onClick={() => setMobileOpen(false)} to="/login">
                  <Button className="mt-2 w-full">
                    <User aria-hidden="true" className="h-4 w-4" />
                    Sign in
                  </Button>
                </Link>
              )}
            </nav>
          </div>
        ) : null}
      </header>

      <Outlet />

      <footer className="mt-auto border-t border-slate-200 bg-white py-10 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="container-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link className="flex items-center gap-2 text-lg font-black text-brand-700 dark:text-brand-300" to="/">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-700 text-white">
                <Store aria-hidden="true" className="h-5 w-5" />
              </span>
              CommerceHub
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-zinc-400">
              A polished storefront experience with product discovery, wishlist saves, cart management, and a protected customer dashboard.
            </p>
          </div>
          <FooterColumn title="Store" links={['Products', 'Wishlist', 'Cart']} />
          <FooterColumn title="Support" links={['Shipping', 'Returns', 'Contact']} />
        </div>
      </footer>
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ember-500 px-1 text-xs font-black text-white">
      {children}
    </span>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-black uppercase tracking-wide text-slate-950 dark:text-zinc-50">{title}</h2>
      <ul className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-zinc-400">
        {links.map((link) => (
          <li key={link}>
            <Link className="hover:text-brand-700 dark:hover:text-brand-300" to={link === 'Products' ? '/products' : '#'}>
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
