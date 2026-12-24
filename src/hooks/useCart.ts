import { useCart as useCartFromContext } from "../contexts/CartContext";

export function useCart() {
  return useCartFromContext();
}

export default useCart;