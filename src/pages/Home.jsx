import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/catalog.js';

export default function Home() {
  const featured = products.slice(0, 8);

  return (
    <div>
      <section className="bg-gradient-to-br from-beige-50 via-beige-100 to-beige-200">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brown-500">New Season</p>
            <h1 className="mt-4 font-serif text-5xl font-bold leading-tight text-brown-800 sm:text-6xl">
              Effortless elegance for every day
            </h1>
            <p className="mt-5 max-w-lg text-brown-700/80">
              Discover clothing, fragrances, watches and heels in timeless white, beige and dark brown tones. Cash on Delivery across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary">Shop Now</Link>
              <Link to="/shop?category=heels" className="btn-outline">Explore Heels</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" alt="Fashion model" className="h-64 w-full rounded-2xl object-cover sm:h-80" />
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600" alt="Styled outfit" className="mt-10 h-64 w-full rounded-2xl object-cover sm:h-80" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-3xl font-bold text-brown-800">Shop by Category</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="rounded-2xl border border-beige-200 bg-beige-50 p-8 text-center transition hover:bg-beige-100">
              <p className="font-serif text-2xl font-semibold text-brown-700">{c.name}</p>
              <p className="mt-2 text-sm text-brown-500">
                {products.filter((p) => p.category === c.slug).length} styles
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold text-brown-800">Featured Picks</h2>
          <Link to="/shop" className="text-sm font-semibold text-brown-700 hover:underline">View all</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}