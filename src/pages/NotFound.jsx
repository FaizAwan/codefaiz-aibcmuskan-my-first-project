import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brown-500">404</p>
      <h1 className="mt-4 font-serif text-5xl font-bold text-brown-800">Page not found</h1>
      <p className="mt-4 text-brown-500">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-8">Back to home</Link>
    </div>
  );
}