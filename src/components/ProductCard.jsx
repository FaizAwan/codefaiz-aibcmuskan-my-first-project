import { Link } from 'react-router-dom';
import { formatPKR } from '../lib/api.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const outOfStock = product.stock <= 0;

  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-beige-100">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {outOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-brown-900 px-3 py-1 text-xs font-medium text-white">
            Sold out
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs uppercase tracking-widest text-beige-400">{product.category_name}</p>
        <h3 className="mt-1 line-clamp-2 font-serif text-lg font-semibold text-brown-900">
          <Link to={`/product/${product.slug}`} className="hover:text-brown-600">{product.name}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-base font-semibold text-brown-800">{formatPKR(product.price_pkr)}</span>
          <button
            onClick={() => addItem(product)}
            disabled={outOfStock}
            className="rounded-full bg-beige-100 px-4 py-2 text-xs font-semibold text-brown-800 transition hover:bg-brown-800 hover:text-white disabled:opacity-40"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}