import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import ProductCard from '../components/ProductCard.jsx';

const titles = {
  clothing: 'Clothing',
  perfumes: 'Perfumes',
  watches: 'Watches',
  heels: 'Heels',
};

export default function Shop() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';
  const max = searchParams.get('max') || '';

  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams();
    if (category) qs.set('category', category);
    if (search) qs.set('search', search);
    if (sort) qs.set('sort', sort);
    if (max) qs.set('max', max);

    api(`/products?${qs.toString()}`)
      .then((data) => { setProducts(data); setError(''); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category, search, sort, max]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  };

  const title = category ? titles[category] || 'Shop' : 'All Products';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-beige-400">Belle Atelier</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-brown-900">{title}</h1>
      </div>

      {/* Filters */}
      <div className="mb-10 grid gap-4 rounded-2xl bg-beige-50 p-5 ring-1 ring-beige-200 md:grid-cols-4">
        <input
          type="search"
          placeholder="Search products..."
          defaultValue={search}
          onKeyDown={(e) => e.key === 'Enter' && updateParam('search', e.currentTarget.value.trim())}
          onBlur={(e) => updateParam('search', e.currentTarget.value.trim())}
          className="input md:col-span-2"
          aria-label="Search products"
        />
        <select
          value={sort}
          onChange={(e) => updateParam('sort', e.target.value)}
          className="input"
          aria-label="Sort products"
        >
          <option value="">Featured</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <select
          value={max}
          onChange={(e) => updateParam('max', e.target.value)}
          className="input"
          aria-label="Maximum price"
        >
          <option value="">Any price</option>
          <option value="5000">Under Rs 5,000</option>
          <option value="10000">Under Rs 10,000</option>
          <option value="15000">Under Rs 15,000</option>
        </select>
      </div>

      {loading && <p className="text-brown-600">Loading products...</p>}
      {error && <p className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl text-brown-800">No products match your filters.</p>
          <p className="mt-2 text-brown-600">Try adjusting your search or price range.</p>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}