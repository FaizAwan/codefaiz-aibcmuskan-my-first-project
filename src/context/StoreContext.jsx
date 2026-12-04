import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Holds cart, the simulated login session, and saved orders.
// Everything is stored in localStorage so the site works without a backend.
const StoreContext = createContext(null);
const KEYS = { cart: 'ba_cart', user: 'ba_user', orders: 'ba_orders', users: 'ba_users' };

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const ADMIN = { name: 'Store Admin', email: 'admin@belleatelier.pk', password: 'Admin@123', role: 'admin' };

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read(KEYS.cart, []));
  const [user, setUser] = useState(() => read(KEYS.user, null));
  const [orders, setOrders] = useState(() => read(KEYS.orders, []));
  const [users, setUsers] = useState(() => read(KEYS.users, []));

  useEffect(() => localStorage.setItem(KEYS.cart, JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem(KEYS.user, JSON.stringify(user)), [user]);
  useEffect(() => localStorage.setItem(KEYS.orders, JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem(KEYS.users, JSON.stringify(users)), [users]);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i
        );
      }
      return [...prev, { id: product.id, name: product.name, slug: product.slug, price: product.price, image: product.image, stock: product.stock, qty: Math.min(qty, product.stock) }];
    });
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) } : i))
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);

  const register = ({ name, email, password }) => {
    const e = email.trim().toLowerCase();
    if (e === ADMIN.email || users.some((u) => u.email === e)) {
      return { ok: false, message: 'This email is already registered.' };
    }
    const newUser = { name, email: e, password, role: 'customer' };
    setUsers((prev) => [...prev, newUser]);
    setUser({ name, email: e, role: 'customer' });
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const e = email.trim().toLowerCase();
    if (e === ADMIN.email && password === ADMIN.password) {
      setUser({ name: ADMIN.name, email: ADMIN.email, role: 'admin' });
      return { ok: true };
    }
    const found = users.find((u) => u.email === e && u.password === password);
    if (!found) return { ok: false, message: 'Incorrect email or password.' };
    setUser({ name: found.name, email: found.email, role: 'customer' });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const placeOrder = ({ customer_name, phone, shipping_address }) => {
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = {
      id: Date.now(),
      customer_name,
      phone,
      shipping_address,
      items: cart.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
      total,
      status: 'pending',
      email: user?.email || '',
      created_at: new Date().toISOString(),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const updateOrderStatus = (id, status) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  const value = useMemo(
    () => ({
      cart, user, orders, addToCart, updateQty, removeFromCart, clearCart,
      register, login, logout, placeOrder, updateOrderStatus,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      cartTotal: cart.reduce((n, i) => n + i.price * i.qty, 0),
    }),
    [cart, user, orders, users]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);