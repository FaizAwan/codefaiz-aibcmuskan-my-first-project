import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import ProductCard from '../components/ProductCard.jsx';

const categories = [
  { name: 'Clothing', slug: 'clothing', desc: 'Effortless everyday pieces', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800' },
  { name: 'Perfumes', slug: 'perfumes', desc: 'Signature scents', img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800' },
  { name: 'Watches', slug: 'watches', desc: 'Timeless accessories', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800' },
  { name: 'Heels', slug: 'heels', desc: 'Step in style', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api('/products').then((data) => setFeatured(data.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-beige-50 via-beige-100 to-beige-200">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brown-600">New Season</p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-brown-900 sm:text-5xl lg:text-6xl">
              Elegance, <span className="italic text-brown-600">Dressed</span> for You
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-brown-700">
              Discover clothing, perfumes, watches and heels curated for the modern woman. Cash on delivery across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary">Shop the Collection</Link>
              <Link to="/shop/heels" className="btn-outline">Explore Heels</Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=900"
              alt="Woman in elegant beige outfit"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-lg sm:block">
              <p className="text-xs uppercase tracking-wider text-beige-400">Starting from</p>
              <p className="font-serif text-2xl font-semibold text-brown-800">Rs 3,450</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold text-brown-900 sm:text-4xl">Shop by Category</h2>
          <p className="mt-2 text-brown-600">Everything you need, in one place</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop/${c.slug}`} className="group relative block overflow-hidden rounded-2xl">
              <img src={c.img} alt={c.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 via-brown-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-semibold">{c.name}</h3>
                <p className="text-sm text-beige-200">{c.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-beige-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-brown-900 sm:text-4xl">New Arrivals</h2>
              <p className="mt-2 text-brown-600">Fresh picks you will love</p>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-brown-800 underline underline-offset-4">View all</Link>
          </div>
          {featured.length === 0 ? (
            <p className="text-brown-600">Loading products...</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Trust strip */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 text-center sm:px-6 md:grid-cols-3">
        {[
          ['Cash on Delivery', 'Pay when your order arrives'],
          ['Nationwide Delivery', 'Fast shipping across Pakistan'],
          ['7-Day Returns', 'Hassle-free returns and exchanges'],
        ].map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-beige-200 p-8">
            <h3 className="font-serif text-xl font-semibold text-brown-900">{title}</h3>
            <p className="mt-2 text-sm text-brown-600">{text}</p>
          </div>
        ))}
      </section>
    </>
  );
}