import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatPKR } from '../data/catalog.js';

const statusStyles = {
  pending: 'bg-beige-200 text-brown-800',
  shipped: 'bg-brown-500 text-white',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Orders() {
  const { user, orders } = useStore();

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown-800">Please log in</h1>
        <p className="mt-3 text-brown-500">Log in to see your order history.</p>
        <Link to="/login" className="btn-primary mt-6">Log in</Link>
      </div>
    );
  }

  const mine = orders.filter((o) => o.email === user.email || user.role === 'admin');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-brown-800">My Orders</h1>

      {mine.length === 0 ? (
        <div className="card mt-10 p-10 text-center">
          <p className="text-brown-500">You have not placed any orders yet.</p>
          <Link to="/shop" className="btn-primary mt-6">Start shopping</Link>
        </div>
      ) : (
        <div className="mt-10 space-y-5">
          {mine.map((o) => (
            <div key={o.id} className="card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-brown-800">Order #{o.id.toString().slice(-6)}</p>
                  <p className="text-xs text-brown-500">{new Date(o.created_at).toLocaleString('en-PK')}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[o.status]}`}>{o.status}</span>
              </div>
              <ul className="mt-4 space-y-1 text-sm text-brown-700">
                {o.items.map((i) => (
                  <li key={i.id}>{i.name} × {i.qty}</li>
                ))}
              </ul>
              <p className="mt-4 text-right font-bold text-brown-700">{formatPKR(o.total)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}