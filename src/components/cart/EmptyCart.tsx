export default function EmptyCart() {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-10 text-center">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Your cart is empty
      </h2>
      <p className="mt-2 text-slate-500 dark:text-gray-400">
        You haven’t added any products to your cart yet.
      </p>
    </section>
  );
}
