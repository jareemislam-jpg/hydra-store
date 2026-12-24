type Props = { loading: boolean; success: string | null; submitError: string | null };

export default function CheckoutActions({ loading, success, submitError }: Props) {
  return (
    <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Please review your information before confirming your order.</p>
      {success && <p role="status" className="mb-4 rounded-lg bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800/60 p-3 text-sm text-green-800 dark:text-green-300">{success}</p>}
      {submitError && <p role="alert" className="mb-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/60 p-3 text-sm text-red-700 dark:text-red-300">{submitError}</p>}
      <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60">
        {loading ? "Confirming…" : "Confirm Order"}
      </button>
      <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">This is a demonstration checkout page. No real payment will be processed.</p>
    </section>
  );
}
