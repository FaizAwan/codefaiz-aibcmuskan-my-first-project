import { useEffect, useState } from 'react';
import { api, formatPKR } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

const emptyProduct = { category_id: 1, name: '', description: '', price_pkr: '', stock: '', image_url: '' };

export default function Admin() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [message, setMessage] = useState('');

  const load = () => {
    api('/admin/stats', { token }).then(setStats).catch(() => {});
    api('/admin/orders', { token }).then(setOrders).catch(() => {});
  };

  useEffect(() => {
    load();
    api('/categories').then(setCategories).catch(() => {});
  }, [token]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api('/admin/products', {
        method: 'POST',
        token,
        body: { ...form, category_id: Number(form.category_id), price_pkr: Number(form.price_pkr), stock: Number(form.stock) },
      });
      setForm(emptyProduct);
      setMessage('Product added successfully.');
      load();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleStatus = async (id, status) => {
    await api(`/admin/orders/${id}`, { method: 'PATCH', token, body: { status } });
    load();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-brown-900">Admin Dashboard</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {[
          ['Products', stats.products],
          ['Orders', stats.orders],
          ['Revenue', formatPKR(stats.revenue)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-brown-900 p-6 text-white">
            <p className="text-xs uppercase tracking-wider text-beige-300">{label}</p>
            <p className="mt-2 font-serif text-3xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-3">
        {/* Add product */}
        <form onSubmit={handleAddProduct} className="space-y-4 rounded-2xl bg-beige-50 p-6 ring-1 ring-beige-200 lg:col-span-1">
          <h2 className="font-serif text-2xl font-semibold text-brown-900">Add Product</h2>
          <select className="input" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input className="input" placeholder="Product name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea className="input" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input className="input" type="number" min="0" placeholder="Price (PKR)" required value={form.price_pkr} onChange={(e) => setForm({ ...form, price_pkr: e.target.value })} />
            <input className="input" type="number" min="0" placeholder="Stock" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <input className="input" placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
          <button type="submit" className="btn-primary w-full">Add Product</button>
          {message && <p className="text-sm text-brown-700">{message}</p>}
        </form>

        {/* Orders */}
        <div className="lg:col-span-2">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-brown-900">Recent Orders</h2>
          <div className="overflow-x-auto rounded-2xl ring-1 ring-beige-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-beige-100 text-brown-800">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-200 bg-white">
                {orders.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-6 text-center text-brown-600">No orders yet.</td></tr>
                )}
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-4 py-3 font-medium">{o.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-brown-900">{o.customer_name}</p>
                      <p className="text-xs text-brown-600">{o.phone}</p>
                    </td>
                    <td className="px-4 py-3">{formatPKR(o.total_pkr)}</td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatus(o.id, e.target.value)}
                        className="rounded-lg border border-beige-300 px-2 py-1 text-sm"
                        aria-label={`Status for order ${o.id}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}