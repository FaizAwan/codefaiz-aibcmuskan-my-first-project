import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api, formatPKR } from '../lib/api.js';

const SHIPPING_PKR = 250;
const FREE_SHIPPING_ABOVE = 10000;

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customer_name: user?.name || '', phone: '', shipping_address: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const shipping = subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_PKR;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="font-serif text-2xl text-brown-800">Your cart is empty.</p>
        <Link to="/shop" className="btn-primary mt-6">Shop now</Link>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        items: items.map((i) => ({ product_id: i.id, quantity: i.quantity })),
      };
      const result = await api('/orders', { method: 'POST', body: payload, token });
      clearCart();
      navigate('/orders', { state: { placed: result.orderId } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-serif text-4xl font-semibold text-brown-900">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-6 rounded-2xl bg-beige-50 p-8 ring-1 ring-beige-200 lg:col-span-2">
          <h2 className="font-serif text-2xl font-semibold text-brown-900">Shipping Details</h2>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-brown-800" htmlFor="customer_name">Full name</label>
            <input id="customer_name" name="customer_name" required value={form.customer_name} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brown-800" htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" required placeholder="03XX-XXXXXXX" value={form.phone} onChange={handleChange} className="input" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-brown-800" htmlFor="shipping_address">Full address</label>
            <textarea id="shipping_address" name="shipping_address" required rows={4} placeholder="House #, street, area, city" value={form.shipping_address} onChange={handleChange} className="input" />
          </div>

          <div className="rounded-xl bg-white p-5 ring-1 ring-beige-200">
            <p className="text-sm font-semibold text-brown-900">Payment method</p>
            <p className="mt-1 text-sm text-brown-600">Cash on Delivery (pay when your order arrives)</p>
          </div>

          {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        </div>

        <aside className="h-fit rounded-2xl bg-brown-900 p-8 text-beige-100 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-semibold text-white">Your Order</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-4">
                <span>{i.name} × {i.quantity}</span>
                <span>{formatPKR(i.price_pkr * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-brown-700 pt-6 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? 'Free' : formatPKR(shipping)}</dd></div>
            <div className="flex justify-between border-t border-brown-700 pt-3 text-base font-semibold text-white">
              <dt>Total</dt><dd>{formatPKR(total)}</dd>
            </div>
          </dl>
          <button type="submit" disabled={loading} className="mt-8 w-full rounded-full bg-beige-200 px-6 py-3 text-sm font-semibold text-brown-900 transition hover:bg-white disabled:opacity-60">
            {loading ? 'Placing order...' : 'Place Order (COD)'}
          </button>
        </aside>
      </form>
    </div>
  );
}