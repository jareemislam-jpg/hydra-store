import { Link } from 'react-router-dom';

export default function BannerSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
      <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40 rounded-full">
        New Arrivals 2026
      </span>

      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        Simple Tech for <span className="text-blue-600 dark:text-blue-400">Everyday Use</span>
      </h1>

      <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
        Find reliable headphones, keyboards, and desk accessories designed for daily work and study.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          to="/products"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Shop Now
        </Link>
        <Link
          to="/products"
          className="px-6 py-3 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-semibold border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}