import useCart from "../hooks/useCart";
import CartHeader from "../components/cart/CartHeader";
import CartLoading from "../components/cart/CartLoading";
import CartError from "../components/cart/CartError";
import EmptyCart from "../components/cart/EmptyCart";
import CartProductsList from "../components/cart/CartProductsList";
import CartSummary from "../components/cart/CartSummary";

export default function Cart() {
  const {
    products,
    loading,
    error,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    subtotal,
    shipping,
    discount,
    total,
  } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-gray-950 px-4 py-10 text-slate-900 dark:text-gray-100 sm:px-6 lg:py-14 transition-colors">
      <div className="mx-auto max-w-6xl">
        <CartHeader />

        {loading ? (
          <CartLoading />
        ) : error ? (
          <CartError message={error} />
        ) : products.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
            <CartProductsList
              products={products}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeProduct}
            />
            <CartSummary
              subtotal={subtotal}
              shipping={shipping}
              discount={discount}
              total={total}
            />
          </div>
        )}
      </div>
    </main>
  );
}
