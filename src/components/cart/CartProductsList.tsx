import CartItem from "../CartItem";
import type { CartProduct } from "../../types/cart";

type CartProductsListProps = {
  products: CartProduct[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function CartProductsList({
  products,
  onIncrease,
  onDecrease,
  onRemove,
}: CartProductsListProps) {
  return (
    <section className="space-y-4" aria-label="Cart products">
      <h2 className="font-semibold text-slate-900 dark:text-gray-100">
        Your products ({products.length})
      </h2>
      {products.map((product) => (
        <CartItem
          key={product.id}
          product={product}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
}
