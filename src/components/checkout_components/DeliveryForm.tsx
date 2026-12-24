import type { ReactNode } from "react";
import type { CheckoutErrors, DemoOrder } from "../../types/checkout";

export const fieldClass = "mt-2 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40";

type Props = {
  order: DemoOrder;
  errors: CheckoutErrors;
  updateOrder: <K extends keyof DemoOrder>(key: K, value: DemoOrder[K]) => void;
  errorFor: (key: keyof CheckoutErrors) => ReactNode;
};

export default function DeliveryForm({ order, errors, updateOrder, errorFor }: Props) {
  return (
    <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Delivery Information</h2>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">Please enter your recipient details.</p>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Full Name
          <input className={fieldClass} value={order.fullName} onChange={(e) => updateOrder("fullName", e.target.value)} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} placeholder="Enter your full name" autoComplete="name" />
          {errorFor("fullName")}
        </label>
        <label className="block text-sm font-medium">Phone Number
          <input className={fieldClass} type="tel" value={order.phone} onChange={(e) => updateOrder("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} placeholder="Enter your phone number" autoComplete="tel" />
          {errorFor("phone")}
        </label>
        <label className="block text-sm font-medium">City
          <select className={fieldClass} value={order.city} onChange={(e) => updateOrder("city", e.target.value)} aria-invalid={!!errors.city}>
            <option value="">Select your city</option><option>Nablus</option><option>Ramallah</option><option>Jerusalem</option><option>Hebron</option>
          </select>
          {errorFor("city")}
        </label>
        <label className="block text-sm font-medium">Delivery Address
          <textarea className={`${fieldClass} resize-none`} rows={3} value={order.address} onChange={(e) => updateOrder("address", e.target.value)} aria-invalid={!!errors.address} placeholder="Enter your full delivery address" autoComplete="street-address" />
          {errorFor("address")}
        </label>
        <label className="block text-sm font-medium">ZIP / Postal Code
          <input className={fieldClass} value={order.zip} onChange={(e) => updateOrder("zip", e.target.value)} aria-invalid={!!errors.zip} placeholder="Enter postal code (optional)" autoComplete="postal-code" />
          {errorFor("zip")}
        </label>
      </div>
    </section>
  );
}
