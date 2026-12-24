import { Link } from "react-router-dom";

export default function WarrantyHeader() {
  return (
    <>
      <p className="mb-5 text-sm">
        <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
          ← Back to store
        </Link>
      </p>

      <header className="mb-8">
        <span className="mt-5 inline-block rounded-full bg-blue-100 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 px-3 py-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
          Hydra Guarantee
        </span>
        <h1 className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
          2-Year Comprehensive Manufacturer Warranty
        </h1>
        <p className="leading-relaxed text-gray-600 dark:text-gray-400">
          We engineer our products to stand the test of time. Every authentic Hydra hardware purchase is protected by our complimentary 2-year full-replacement worldwide warranty policy.
        </p>
      </header>
    </>
  );
}
