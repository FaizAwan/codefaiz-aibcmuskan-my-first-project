import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-brown-900 text-beige-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-serif text-2xl text-white">Belle Atelier</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-beige-300">
            Curated women's clothing, signature perfumes, timeless watches and elegant heels, delivered across Pakistan.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop/clothing" className="hover:text-white">Clothing</Link></li>
            <li><Link to="/shop/perfumes" className="hover:text-white">Perfumes</Link></li>
            <li><Link to="/shop/watches" className="hover:text-white">Watches</Link></li>
            <li><Link to="/shop/heels" className="hover:text-white">Heels</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Help</h4>
          <ul className="space-y-2 text-sm text-beige-300">
            <li>Cash on Delivery available</li>
            <li>Delivery in 3-5 working days</li>
            <li>Easy 7-day returns</li>
            <li>support@belleatelier.pk</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brown-800 py-5 text-center text-xs text-beige-400">
        © {new Date().getFullYear()} Belle Atelier. All rights reserved.
      </div>
    </footer>
  );
}