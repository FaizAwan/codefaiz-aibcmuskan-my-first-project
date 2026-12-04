import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { api, formatPKR } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const statusStyles = {
  pending: 'bg-beige-200 text-brown-800',
  shipped: 'bg-brown-600 text-white',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Orders() {
  const { token } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/orders/mine', { token })
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-brown-900">My Orders</h1>

      {location.state?.placed && (
        <div className="mt-6 rounded-2xl bg-beige-100 p-5 text-brown-800 ring-1 ring-beige-300">
          Thank you! Your order <strong>#{location.state.placed}</strong> has been placed. We will contact you to confirm delivery.
        </div>
      )}

      {loading && <p className="mt-8 text-brown-600">Loading orders...</p>}
      {error && <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}

      {!loading && !error && orders.length === 0 && (
        <div className="mt-12 text-center">
          <p className="text-brown-600">You have not placed any orders yet.</p>
          <Link to="/shop" className="btn-primary mt-6">Start shopping</Link>
        </div>
      )}

      <ul className="mt-8 space-y-4">
        {orders.map((o) => (
          <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6 ring-1 ring-beige-200">
            <div>
              <p className="font-semibold text-brown-900">Order #{o.id}</p>
              <p className="text-sm text-brown-600">{new Date(o.created_at).toLocaleDateString('en-PK', { dateStyle: 'medium' })}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-brown-800">{formatPKR(o.total_pkr)}</p>
              <span className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[o.status]}`}>
                {o.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}