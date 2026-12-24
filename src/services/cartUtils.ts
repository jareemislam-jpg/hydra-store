import type { CartProduct, CartSummary, StoreProduct } from "../types/cart";

export function addProduct(products: CartProduct[], product: StoreProduct): CartProduct[] {
  const existing = products.find((item) => item.id === product.id);
  if (existing) {
    return products.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
  }
  return [...products, { ...product, quantity: 1 }];
}

export function changeQuantity(products: CartProduct[], id: string, change: 1 | -1): CartProduct[] {
  return products.map((item) => item.id === id
    ? { ...item, quantity: Math.max(1, item.quantity + change) }
    : item);
}

export function removeProduct(products: CartProduct[], id: string): CartProduct[] {
  return products.filter((item) => item.id !== id);
}

export function calculateCart(products: CartProduct[]): CartSummary {
  const subtotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = products.length > 0 ? 10 : 0;
  const discount = Math.min(15, subtotal);
  const total = Math.max(0, subtotal + shipping - discount);
  return { subtotal, shipping, discount, total };
}
