import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/catalog.js';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const search = params.get('search') || '';
  const sort = params.get('sort') || 'default';

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  const list = useMemo(() => {
    let result = [...products];
    if (category) result = result.filter((p) => p.category === category);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, search, sort]);

  const title = categories.find((c) => c.slug === category)?.name || 'All Products';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-serif text-4xl font-bold text-brown-800">{title}</h1>
          <p className="mt-2 text-sm text-brown-500">{list.length} products</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            className="input md:w-64"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setParam('search', e.target.value)}
            aria-label="Search products"
          />
          <select
            className="input md:w-48"
            value={sort}
            onChange={(e) => setParam('sort', e.target.value === 'default' ? '' : e.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setParam('category', '')}
          className={`rounded-full px-4 py-2 text-sm font-medium ${!category ? 'bg-brown-700 text-white' : 'bg-beige-100 text-brown-700'}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setParam('category', c.slug)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${category === c.slug ? 'bg-brown-700 text-white' : 'bg-beige-100 text-brown-700'}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {list.length ? (
        <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-brown-500">No products match your search.</p>
      )}
    </div>
  );
}