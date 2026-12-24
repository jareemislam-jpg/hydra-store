import { useState } from "react";
import type { CartProduct } from "../types/cart";

type CartItemProps = {
  product: CartProduct;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function CartItem({ product, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:flex-row sm:items-center transition-colors">
      <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 dark:bg-gray-800">
        {imageUnavailable ? (
          <span
            aria-label={`${product.name} image unavailable`}
            className="px-2 text-center text-xs font-medium text-slate-400 dark:text-gray-500"
          >
            Image unavailable
          </span>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageUnavailable(true)}
            className="h-full w-full object-contain"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-slate-900 dark:text-white">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-gray-400">
          {product.description}
        </p>
        <p className="mt-2 font-semibold text-cyan-700 dark:text-cyan-400">
          ${product.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex items-center gap-3" aria-label={`Quantity for ${product.name}`}>
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={product.quantity <= 1}
          onClick={() => onDecrease(product.id)}
          className="h-9 w-9 rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-lg hover:bg-slate-100 dark:hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <span className="min-w-6 text-center font-medium text-slate-900 dark:text-gray-100">
          {product.quantity}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => onIncrease(product.id)}
          className="h-9 w-9 rounded-lg border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-lg hover:bg-slate-100 dark:hover:bg-gray-700"
        >
          +
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 sm:w-28 sm:flex-col sm:items-end">
        <strong className="text-slate-900 dark:text-white">
          ${(product.price * product.quantity).toFixed(2)}
        </strong>
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="text-sm text-rose-600 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300"
        >
          Remove
        </button>
      </div>
    </article>
  );
}