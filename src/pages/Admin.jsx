import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { products, formatPKR } from '../data/catalog.js';

export default function Admin() {
  const { user, orders, updateOrderStatus } = useStore();

  if (user?.role !== 'admin') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown-800">Admins only</h1>
        <p className="mt-3 text-brown-500">Log in with the admin account to manage the store.</p>
        <Link to="/login" className="btn-primary mt-6">Log in</Link>
      </div>
    );
  }

  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl font-bold text-brown-800">Admin Dashboard</h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm text-brown-500">Products</p>
          <p className="mt-2 font-serif text-3xl font-bold text-brown-800">{products.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-brown-500">Orders</p>
          <p className="mt-2 font-serif text-3xl font-bold text-brown-800">{orders.length}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-brown-500">Revenue</p>
          <p className="mt-2 font-serif text-3xl font-bold text-brown-800">{formatPKR(revenue)}</p>
        </div>
      </div>

      <h2 className="mt-12 font-serif text-2xl font-bold text-brown-800">Orders</h2>
      {orders.length === 0 ? (
        <p className="mt-4 text-brown-500">No orders yet.</p>
      ) : (
        <div className="card mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-beige-100 text-brown-700">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-beige-200">
                  <td className="px-4 py-3">#{o.id.toString().slice(-6)}</td>
                  <td className="px-4 py-3">{o.customer_name}<br /><span className="text-xs text-brown-500">{o.shipping_address}</span></td>
                  <td className="px-4 py-3">{o.phone}</td>
                  <td className="px-4 py-3 font-semibold">{formatPKR(o.total)}</td>
                  <td className="px-4 py-3">
                    <select className="input !py-2" value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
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
      )}

      <h2 className="mt-12 font-serif text-2xl font-bold text-brown-800">Products</h2>
      <div className="card mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-beige-100 text-brown-700">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-beige-200">
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3 capitalize">{p.category}</td>
                <td className="px-4 py-3">{formatPKR(p.price)}</td>
                <td className="px-4 py-3">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}