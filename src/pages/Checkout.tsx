import { useState, type FormEvent } from "react";
import type { CardDemoFields, CheckoutErrors, DemoOrder } from "../types/checkout";
import { submitDemoOrder } from "../services/checkoutApi";
import useCart from "../hooks/useCart";
import CheckoutHeader from "../components/checkout_components/CheckoutHeader";
import OrderSummary from "../components/checkout_components/OrderSummary";
import DeliveryForm from "../components/checkout_components/DeliveryForm";
import PaymentSection from "../components/checkout_components/PaymentSection";
import CheckoutActions from "../components/checkout_components/CheckoutActions";

const initialOrder: DemoOrder = { fullName: "", phone: "", city: "", address: "", zip: "", paymentMethod: "card" };
const initialCard: CardDemoFields = { cardName: "", cardNumber: "", expiry: "", cvv: "" };

export default function Checkout() {
  const cart = useCart();
  const [order, setOrder] = useState<DemoOrder>(initialOrder);
  const [card, setCard] = useState<CardDemoFields>(initialCard);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): CheckoutErrors {
    const next: CheckoutErrors = {};
    if (order.fullName.trim().length < 2) next.fullName = "Enter your full name.";
    if (!/^\+?[\d\s()-]{7,20}$/.test(order.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!order.city) next.city = "Select your city.";
    if (order.address.trim().length < 5) next.address = "Enter a complete delivery address.";
    if (order.zip.trim() && !/^[\w\s-]{3,12}$/.test(order.zip.trim())) next.zip = "Enter a valid postal code or leave this field empty.";
    if (order.paymentMethod === "card") {
      if (card.cardName.trim().length < 2) next.cardName = "Enter the demo cardholder name.";
      if (!/^0{4}[ -]?0{4}[ -]?0{4}[ -]?0{4}$/.test(card.cardNumber.trim())) next.cardNumber = "Use the demo number 0000 0000 0000 0000.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry.trim())) next.expiry = "Use a valid MM/YY date, such as 12/30.";
      if (!/^000$/.test(card.cvv.trim())) next.cvv = "Use the demo security code 000.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    try {
      const result = await submitDemoOrder(order);
      cart.clearCart();
      setSuccess(`Demo order ${result.orderId} confirmed. No payment was processed.`);
    } catch {
      setSubmitError("We couldn’t submit the demo order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function updateOrder<K extends keyof DemoOrder>(key: K, value: DemoOrder[K]) {
    setOrder((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function updateCard<K extends keyof CardDemoFields>(key: K, value: CardDemoFields[K]) {
    setCard((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  const errorFor = (key: keyof CheckoutErrors) => errors[key] && (
    <p id={`${key}-error`} role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[key]}</p>
  );

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 text-gray-800 dark:text-gray-100 sm:px-6 transition-colors">
      <div className="mx-auto max-w-3xl">
        <CheckoutHeader />
        <OrderSummary products={cart.products} loading={cart.loading} subtotal={cart.subtotal} shipping={cart.shipping} discount={cart.discount} total={cart.total} />
        <form onSubmit={handleSubmit} noValidate>
          <DeliveryForm order={order} errors={errors} updateOrder={updateOrder} errorFor={errorFor} />
          <PaymentSection order={order} card={card} errors={errors} updateOrder={updateOrder} updateCard={updateCard} errorFor={errorFor} />
          <CheckoutActions loading={loading} success={success} submitError={submitError} />
        </form>
      </div>
    </main>
  );
}
