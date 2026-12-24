import type { ReactNode } from "react";
import type { CardDemoFields, CheckoutErrors, DemoOrder, PaymentMethod } from "../../types/checkout";
import { fieldClass } from "./DeliveryForm";

type Props = {
  order: DemoOrder;
  card: CardDemoFields;
  errors: CheckoutErrors;
  updateOrder: <K extends keyof DemoOrder>(key: K, value: DemoOrder[K]) => void;
  updateCard: <K extends keyof CardDemoFields>(key: K, value: CardDemoFields[K]) => void;
  errorFor: (key: keyof CheckoutErrors) => ReactNode;
};

const methods = [
  ["card", "Credit / Debit Card", "Visa, Mastercard", "VISA"],
  ["wallet", "Digital Wallet", "Pay using a digital wallet.", "👛"],
  ["bank", "Bank Transfer", "Transfer payment through your bank.", "🏦"],
  ["cash", "Cash on Delivery", "Pay when your order arrives.", "💵"],
] as const;

export default function PaymentSection({ order, card, errors, updateOrder, updateCard, errorFor }: Props) {
  return (
    <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Payment Method</h2>
      <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">Choose your preferred payment method.</p>
      <div className="space-y-3">
        {methods.map(([value, title, description, icon]) => (
          <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${order.paymentMethod === value ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30" : "border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500"}`}>
            <input type="radio" name="payment" value={value} checked={order.paymentMethod === value} onChange={() => updateOrder("paymentMethod", value as PaymentMethod)} className="h-4 w-4 accent-blue-600" />
            <span className="flex-1"><span className="block font-medium text-gray-900 dark:text-gray-100">{title}</span><span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">{description}</span></span>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{icon}</span>
          </label>
        ))}
      </div>
      {order.paymentMethod === "card" && (
        <div className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-4">
          <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">Card Information (Demo)</h3>
          <p className="mb-4 text-xs text-gray-600 dark:text-gray-400">Demo fields only. Do not enter real payment information. Use the sample values shown in each field.</p>
          <div className="space-y-4">
            <label className="block text-sm font-medium">Cardholder Name
              <input className={fieldClass} value={card.cardName} onChange={(e) => updateCard("cardName", e.target.value)} placeholder="Demo User" aria-invalid={!!errors.cardName} />{errorFor("cardName")}
            </label>
            <label className="block text-sm font-medium">Demo Card Number
              <input className={fieldClass} inputMode="numeric" autoComplete="off" value={card.cardNumber} onChange={(e) => updateCard("cardNumber", e.target.value)} placeholder="0000 0000 0000 0000" aria-invalid={!!errors.cardNumber} />{errorFor("cardNumber")}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="block text-sm font-medium">Expiry Date
                <input className={fieldClass} autoComplete="off" value={card.expiry} onChange={(e) => updateCard("expiry", e.target.value)} placeholder="12/30" aria-invalid={!!errors.expiry} />{errorFor("expiry")}
              </label>
              <label className="block text-sm font-medium">Demo Security Code
                <input className={fieldClass} inputMode="numeric" autoComplete="off" value={card.cvv} onChange={(e) => updateCard("cvv", e.target.value)} placeholder="000" aria-invalid={!!errors.cvv} />{errorFor("cvv")}
              </label>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
