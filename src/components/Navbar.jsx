import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=clothing', label: 'Clothing' },
  { to: '/shop?category=perfumes', label: 'Perfumes' },
  { to: '/shop?category=watches', label: 'Watches' },
  { to: '/shop?category=heels', label: 'Heels' },
];

export default function Navbar() {
  const { cartCount, user, logout } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-beige-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="font-serif text-2xl font-bold tracking-wide text-brown-700">
          Belle Atelier
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.to === '/'}
              className="text-sm font-medium text-brown-700 hover:text-brown-500"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm font-medium text-brown-700 hover:text-brown-500">Admin</Link>
              )}
              <Link to="/orders" className="text-sm font-medium text-brown-700 hover:text-brown-500">My Orders</Link>
              <button onClick={logout} className="btn-outline !px-4 !py-2 text-xs">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="hidden text-sm font-medium text-brown-700 hover:text-brown-500 md:inline">Login</Link>
          )}

          <Link to="/cart" className="relative rounded-full bg-beige-100 px-4 py-2 text-sm font-semibold text-brown-700">
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brown-700 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-brown-700 lg:hidden"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-beige-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium text-brown-700">
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-4 border-t border-beige-200 pt-3 text-sm font-medium text-brown-700">
              {user ? (
                <>
                  {user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>}
                  <Link to="/orders" onClick={() => setOpen(false)}>My Orders</Link>
                  <button onClick={() => { logout(); setOpen(false); }}>Logout</button>
                </>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}