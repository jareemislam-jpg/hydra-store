import { Link } from "react-router-dom";

type CartSummaryProps = {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

export default function CartSummary({
  subtotal,
  shipping,
  discount,
  total,
}: CartSummaryProps) {
  return (
    <aside className="h-fit rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        Order summary
      </h2>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-500 dark:text-gray-400">Subtotal</span>
          <span className="text-slate-900 dark:text-gray-100">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 dark:text-gray-400">Shipping</span>
          <span className="text-slate-900 dark:text-gray-100">${shipping.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500 dark:text-gray-400">Discount</span>
          <span className="text-emerald-700 dark:text-emerald-400">
            −${discount.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="my-5 border-t border-slate-200 dark:border-gray-800" />
      <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <Link
        to="/checkout"
        className="mt-6 block w-full rounded-xl bg-cyan-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-cyan-800"
      >
        Proceed to checkout
      </Link>
      <p className="mt-3 text-center text-xs text-slate-500 dark:text-gray-400">
        Secure checkout · Demo storefront
      </p>
    </aside>
  );
}
