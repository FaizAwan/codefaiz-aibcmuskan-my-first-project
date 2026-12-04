import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatPKR } from '../data/catalog.js';

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartTotal } = useStore();

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-bold text-brown-800">Your cart is empty</h1>
        <p className="mt-3 text-brown-500">Find something you love in our shop.</p>
        <Link to="/shop" className="btn-primary mt-8">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-brown-800">Shopping Cart</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => (
            <div key={item.id} className="card flex gap-4 p-4">
              <img src={item.image} alt={item.name} className="h-28 w-24 rounded-xl object-cover" />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <Link to={`/product/${item.slug}`} className="font-semibold text-brown-800 hover:underline">{item.name}</Link>
                  <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-600 hover:underline">Remove</button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center rounded-full border border-beige-300">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-3 py-1" aria-label="Decrease">−</button>
                    <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-3 py-1" aria-label="Increase">+</button>
                  </div>
                  <p className="font-bold text-brown-700">{formatPKR(item.price * item.qty)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="card h-fit p-6">
          <h2 className="font-serif text-2xl font-bold text-brown-800">Order Summary</h2>
          <div className="mt-6 flex justify-between text-sm text-brown-700">
            <span>Subtotal</span>
            <span>{formatPKR(cartTotal)}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm text-brown-700">
            <span>Delivery</span>
            <span>{cartTotal >= 10000 ? 'Free' : formatPKR(250)}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-beige-200 pt-4 text-lg font-bold text-brown-800">
            <span>Total</span>
            <span>{formatPKR(cartTotal + (cartTotal >= 10000 ? 0 : 250))}</span>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">Proceed to Checkout</Link>
          <p className="mt-3 text-center text-xs text-brown-500">Free delivery on orders above PKR 10,000</p>
        </aside>
      </div>
    </div>
  );
}