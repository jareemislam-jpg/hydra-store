import { createContext } from "react";
import type { CartProduct, StoreProduct } from "../types/cart";

export type CartContextValue = {
  products: CartProduct[];
  loading: boolean;
  error: string | null;
  addProductToCart: (product: StoreProduct) => void;
  addCatalogProductToCart: (productId: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  removeProduct: (id: number) => void;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

export const CartContext = createContext<CartContextValue | null>(null);
