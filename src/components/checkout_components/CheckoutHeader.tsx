import { Link } from "react-router-dom";

export default function CheckoutHeader() {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
        HYDRA STORE
      </p>
      <h1 className="mb-2 mt-4 text-3xl font-bold text-gray-900 dark:text-white">Checkout</h1>
      <p className="mb-8 text-gray-500 dark:text-gray-400">
        Complete your order by providing your delivery and payment information.
      </p>
      <p className="mb-5 text-sm">
        <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
          ← Back to shopping cart
        </Link>
        <span className="px-2 text-gray-300 dark:text-gray-600">·</span>
        <Link to="/warranty" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
          Warranty information
        </Link>
      </p>
    </>
  );
}
