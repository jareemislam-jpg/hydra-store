import type { Product } from "../data/products";

export type StoreProduct = Product;

export type CartProduct = StoreProduct & {
  quantity: number;
};

export type CartSummary = {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};