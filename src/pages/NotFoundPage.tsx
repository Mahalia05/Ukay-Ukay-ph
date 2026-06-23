import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-24 text-center page-enter">
      <div className="text-8xl mb-6 animate-bounce-gentle">🧺</div>
      <h1 className="font-display text-5xl md:text-6xl font-bold text-dark-900 dark:text-dark-50 mb-4">
        404 — <span className="text-brand-600">Wala Dito!</span>
      </h1>
      <p className="text-xl text-dark-500 dark:text-dark-400 mb-3 max-w-md">
        Uy! This page seems to have been thrifted away. 😄
      </p>
      <p className="text-dark-400 dark:text-dark-500 mb-10">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" id="not-found-home-btn" className="btn-primary">Back to Home</Link>
        <Link to="/shop" className="btn-outline">Browse Shop</Link>
      </div>
    </main>
  );
}
