import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const links = [
  { to: '/shop', label: 'Shop All' },
  { to: '/shop/clothing', label: 'Clothing' },
  { to: '/shop/perfumes', label: 'Perfumes' },
  { to: '/shop/watches', label: 'Watches' },
  { to: '/shop/heels', label: 'Heels' },
];

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-beige-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="font-serif text-2xl font-semibold tracking-wide text-brown-800">
          Belle <span className="text-beige-400">Atelier</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-brown-600 ${
                  isActive ? 'text-brown-800 underline underline-offset-8 decoration-beige-400' : 'text-brown-600'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="hidden items-center gap-4 sm:flex">
              {isAdmin && (
                <Link to="/admin" className="text-sm font-medium text-brown-600 hover:text-brown-800">Admin</Link>
              )}
              <Link to="/orders" className="text-sm font-medium text-brown-600 hover:text-brown-800">My Orders</Link>
              <button onClick={handleLogout} className="text-sm font-medium text-brown-600 hover:text-brown-800">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden text-sm font-medium text-brown-600 hover:text-brown-800 sm:block">
              Login
            </Link>
          )}

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-beige-100 text-brown-800 transition hover:bg-beige-200"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" strokeLinejoin="round" />
              <path d="M9 7a3 3 0 0 1 6 0" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brown-800 px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-beige-100 text-brown-800 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-beige-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-brown-700 font-medium">
                {l.label}
              </Link>
            ))}
            <hr className="border-beige-200" />
            {user ? (
              <>
                {isAdmin && <Link to="/admin" onClick={() => setOpen(false)} className="text-brown-700">Admin</Link>}
                <Link to="/orders" onClick={() => setOpen(false)} className="text-brown-700">My Orders</Link>
                <button onClick={handleLogout} className="text-left text-brown-700">Logout</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="text-brown-700">Login</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}