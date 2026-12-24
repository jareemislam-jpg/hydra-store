import { Link } from "react-router-dom";
import type { CartProduct } from "../../types/cart";

type Props = {
  products: CartProduct[];
  loading: boolean;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

export default function OrderSummary({ products, loading, subtotal, shipping, discount, total }: Props) {
  return (
    <section aria-label="Cart order summary" className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Your Order</h2>
      {loading ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading cart…</p>
      ) : products.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          Your cart is empty. <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">Return to cart</Link>
        </p>
      ) : (
        <>
          <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
            {products.map((product) => (
              <li key={product.id} className="flex justify-between gap-4 py-2 text-sm">
                <span>{product.name} <span className="text-gray-500 dark:text-gray-400">× {product.quantity}</span></span>
                <span>${(product.price * product.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 space-y-2 border-t border-gray-200 dark:border-gray-800 pt-3 text-sm">
            <div className="flex justify-between"><dt className="text-gray-500 dark:text-gray-400">Subtotal</dt><dd>${subtotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500 dark:text-gray-400">Shipping</dt><dd>${shipping.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-500 dark:text-gray-400">Discount</dt><dd className="text-emerald-700 dark:text-emerald-400">−${discount.toFixed(2)}</dd></div>
            <div className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-2 font-semibold text-gray-900 dark:text-white"><dt>Total</dt><dd>${total.toFixed(2)}</dd></div>
          </dl>
        </>
      )}
    </section>
  );
}
