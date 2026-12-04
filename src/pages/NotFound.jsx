import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-beige-400">404</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold text-brown-900">Page not found</h1>
      <p className="mt-4 text-brown-600">The page you are looking for may have moved.</p>
      <Link to="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}