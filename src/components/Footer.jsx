import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-brown-800 text-beige-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">Belle Atelier</h3>
          <p className="mt-3 text-sm text-beige-200/80">
            Women's clothing, perfumes, watches and heels, curated for everyday elegance. All prices in PKR.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/shop?category=clothing" className="hover:text-white">Clothing</Link></li>
            <li><Link to="/shop?category=perfumes" className="hover:text-white">Perfumes</Link></li>
            <li><Link to="/shop?category=watches" className="hover:text-white">Watches</Link></li>
            <li><Link to="/shop?category=heels" className="hover:text-white">Heels</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Help</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Cash on Delivery across Pakistan</li>
            <li>7-day easy returns</li>
            <li>WhatsApp support: 0300-0000000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brown-700 py-5 text-center text-xs text-beige-200/70">
        © {new Date().getFullYear()} Belle Atelier. All rights reserved.
      </div>
    </footer>
  );
}