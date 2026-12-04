import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';

export default function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(form);
    if (!result.ok) return setError(result.message);
    navigate('/orders');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="card p-8">
        <h1 className="font-serif text-3xl font-bold text-brown-800">Welcome back</h1>
        <p className="mt-2 text-sm text-brown-500">Log in to view your orders and checkout faster.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-brown-700">Email</label>
            <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brown-700">Password</label>
            <input type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn-primary w-full">Log In</button>
        </form>

        <p className="mt-6 text-center text-sm text-brown-700">
          New here? <Link to="/register" className="font-semibold underline">Create an account</Link>
        </p>
        <p className="mt-4 rounded-xl bg-beige-50 p-3 text-center text-xs text-brown-500">
          Admin demo: admin@belleatelier.pk / Admin@123
        </p>
      </div>
    </div>
  );
}