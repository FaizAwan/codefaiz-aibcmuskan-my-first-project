import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatPKR } from '../data/catalog.js';

export default function Checkout() {
  const { cart, cartTotal, placeOrder, user } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customer_name: user?.name || '', phone: '', shipping_address: '' });
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  const delivery = cartTotal >= 10000 ? 0 : 250;
  const grandTotal = cartTotal + delivery;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    if (!form.customer_name || !form.phone || !form.shipping_address) {
      return setError('Please fill in all shipping details.');
    }
    if (!/^(03\d{9}|\+923\d{9})$/.test(form.phone.replace(/[\s-]/g, ''))) {
      return setError('Enter a valid Pakistani mobile number (e.g. 03001234567).');
    }
    setPlaced(placeOrder(form));
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-beige-200 text-3xl">✓</div>
        <h1 className="mt-6 font-serif text-4xl font-bold text-brown-800">Thank you for your order!</h1>
        <p className="mt-3 text-brown-700/80">
          Order <strong>#{placed.id.toString().slice(-6)}</strong> for {formatPKR(placed.total + delivery)} is confirmed. Pay cash on delivery.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/orders" className="btn-primary">View My Orders</Link>
          <Link to="/shop" className="btn-outline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown-800">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary mt-6">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-brown-800">Checkout</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="card space-y-5 p-6 lg:col-span-2">
          <h2 className="font-serif text-2xl font-bold text-brown-800">Shipping details</h2>

          <div>
            <label className="mb-1 block text-sm font-medium text-brown-700">Full name</label>
            <input className="input" name="customer_name" value={form.customer_name} onChange={handleChange} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brown-700">Mobile number</label>
            <input className="input" name="phone" placeholder="03001234567" value={form.phone} onChange={handleChange} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brown-700">Complete address</label>
            <textarea className="input min-h-28" name="shipping_address" value={form.shipping_address} onChange={handleChange} />
          </div>

          <div className="rounded-xl bg-beige-50 p-4 text-sm text-brown-700">
            Payment method: <strong>Cash on Delivery</strong>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {!user && (
            <p className="text-sm text-brown-700">
              Please <Link to="/login" className="font-semibold underline">log in</Link> to place your order.
            </p>
          )}

          <button type="submit" className="btn-primary w-full">Place Order</button>
        </form>

        <aside className="card h-fit p-6">
          <h2 className="font-serif text-2xl font-bold text-brown-800">Your items</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {cart.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 text-brown-700">
                <span>{i.name} × {i.qty}</span>
                <span>{formatPKR(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-2 border-t border-beige-200 pt-4 text-sm text-brown-700">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(cartTotal)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{delivery ? formatPKR(delivery) : 'Free'}</span></div>
          </div>
          <div className="mt-4 flex justify-between border-t border-beige-200 pt-4 text-lg font-bold text-brown-800">
            <span>Total</span>
            <span>{formatPKR(grandTotal)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}