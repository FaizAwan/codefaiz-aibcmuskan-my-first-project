import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatPKR } from '../lib/api.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setProduct(null);
    api(`/products/${slug}`)
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="font-serif text-2xl text-brown-800">{error}</p>
        <Link to="/shop" className="btn-primary mt-6">Back to shop</Link>
      </div>
    );
  }

  if (!product) return <p className="px-4 py-24 text-center text-brown-600">Loading...</p>;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav className="mb-8 text-sm text-brown-600">
        <Link to="/" className="hover:text-brown-800">Home</Link> /{' '}
        <Link to={`/shop/${product.category_slug}`} className="hover:text-brown-800">{product.category_name}</Link> /{' '}
        <span className="text-brown-900">{product.name}</span>
      </nav>

      <div className="grid gap-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl bg-beige-100">
          <img src={product.image_url} alt={product.name} className="aspect-[4/5] w-full object-cover" />
        </div>

        <div className="flex flex-col">
          <p className="text-xs uppercase tracking-[0.25em] text-beige-400">{product.category_name}</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-brown-900">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-brown-800">{formatPKR(product.price_pkr)}</p>

          <p className="mt-6 leading-relaxed text-brown-700">{product.description}</p>

          <p className={`mt-6 text-sm font-medium ${product.stock > 0 ? 'text-green-700' : 'text-red-700'}`}>
            {product.stock > 0 ? `In stock (${product.stock} available)` : 'Currently sold out'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-beige-300">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-lg text-brown-800"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="px-4 py-2 text-lg text-brown-800"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button onClick={handleAdd} disabled={product.stock <= 0} className="btn-primary min-w-[200px]">
              {added ? 'Added to cart ✓' : 'Add to Cart'}
            </button>
          </div>

          <ul className="mt-10 space-y-2 border-t border-beige-200 pt-6 text-sm text-brown-700">
            <li>• Cash on Delivery available nationwide</li>
            <li>• Delivery in 3-5 working days</li>
            <li>• 7-day easy returns</li>
          </ul>
        </div>
      </div>
    </div>
  );
}