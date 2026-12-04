import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { products, categories, formatPKR } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  const product = products.find((p) => p.slug === slug);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown-800">Product not found</h1>
        <Link to="/shop" className="btn-primary mt-6">Back to shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const categoryName = categories.find((c) => c.slug === product.category)?.name;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-brown-500">
        <Link to="/shop" className="hover:underline">Shop</Link> / <Link to={`/shop?category=${product.category}`} className="hover:underline">{categoryName}</Link> / <span className="text-brown-800">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-beige-100">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-brown-500">{categoryName}</p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-brown-800">{product.name}</h1>
          <p className="mt-4 text-2xl font-bold text-brown-700">{formatPKR(product.price)}</p>
          <p className="mt-6 leading-relaxed text-brown-700/80">{product.description}</p>

          <p className="mt-6 text-sm">
            {product.stock > 0 ? (
              <span className="font-medium text-emerald-700">In stock ({product.stock} left)</span>
            ) : (
              <span className="font-medium text-red-600">Out of stock</span>
            )}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-beige-300">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-lg" aria-label="Decrease quantity">−</button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-4 py-2 text-lg" aria-label="Increase quantity">+</button>
            </div>
            <button onClick={handleAdd} disabled={product.stock === 0} className="btn-primary">
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
            <button onClick={() => { handleAdd(); navigate('/cart'); }} disabled={product.stock === 0} className="btn-outline">
              Buy Now
            </button>
          </div>

          <ul className="mt-10 space-y-2 border-t border-beige-200 pt-6 text-sm text-brown-700/80">
            <li>✓ Cash on Delivery available</li>
            <li>✓ 7-day easy returns</li>
            <li>✓ Delivery in 2–4 working days</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-3xl font-bold text-brown-800">You may also like</h2>
          <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}