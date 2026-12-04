import { Link } from 'react-router-dom';
import { formatPKR } from '../data/catalog.js';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/5] overflow-hidden bg-beige-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-widest text-brown-500">{product.category}</p>
        <h3 className="mt-1 line-clamp-2 font-semibold text-brown-800">{product.name}</h3>
        <p className="mt-2 font-bold text-brown-700">{formatPKR(product.price)}</p>
      </div>
    </Link>
  );
}