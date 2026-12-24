import { Link } from 'react-router-dom';

export default function ShippingHeader() {
  return (
    <>
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-semibold">Shipping Policy</span>
      </div>

      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3.5 py-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition mb-8"
      >
        ← Back to Store
      </Link>

      {/* Title & Subtitle */}
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/40 rounded-full">
          Global Logistics
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Worldwide Express Shipping Policy
        </h1>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Every Hydra purchase is handled with care, packed in sustainable FSC-certified protective materials, and dispatched from our primary distribution hubs in Stockholm and Frankfurt.
        </p>
      </div>
    </>
  );
}