import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatPKR } from '../lib/api.js';

const SHIPPING_PKR = 250;
const FREE_SHIPPING_ABOVE = 10000;

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_PKR;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-brown-900">Your cart is empty</h1>
        <p className="mt-4 text-brown-600">Find something you love and it will appear here.</p>
        <Link to="/shop" className="btn-primary mt-8">Continue shopping</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 font-serif text-4xl font-semibold text-brown-900">Shopping Cart</h1>

      <div className="grid gap-10 lg:grid-cols-3">
        <ul className="space-y-6 lg:col-span-2">
          {items.map((item) => (
            <li key={item.id} className="flex gap-5 rounded-2xl bg-beige-50 p-4 ring-1 ring-beige-200">
              <img src={item.image_url} alt={item.name} className="h-28 w-24 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-brown-900">{item.name}</h3>
                    <p className="text-sm text-brown-600">{formatPKR(item.price_pkr)} each</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-sm text-brown-500 hover:text-red-700">
                    Remove
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-beige-300 bg-white">
                    <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-3 py-1 text-brown-800" aria-label="Decrease">−</button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-3 py-1 text-brown-800" aria-label="Increase">+</button>
                  </div>
                  <span className="font-semibold text-brown-800">{formatPKR(item.price_pkr * item.quantity)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl bg-brown-900 p-8 text-beige-100 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-semibold text-white">Order Summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : formatPKR(shipping)}</dd>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-beige-400">
                Add {formatPKR(FREE_SHIPPING_ABOVE - subtotal)} more for free shipping.
              </p>
            )}
            <div className="mt-4 flex justify-between border-t border-brown-700 pt-4 text-base font-semibold text-white">
              <dt>Total</dt>
              <dd>{formatPKR(total)}</dd>
            </div>
          </dl>
          <button onClick={handleCheckout} className="mt-8 w-full rounded-full bg-beige-200 px-6 py-3 text-sm font-semibold text-brown-900 transition hover:bg-white">
            Proceed to Checkout
          </button>
          <p className="mt-4 text-center text-xs text-beige-400">Cash on Delivery available</p>
        </aside>
      </div>
    </div>
  );
}