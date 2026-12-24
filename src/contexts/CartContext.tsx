import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartProduct, CartSummary, StoreProduct } from "../types/cart";
import { getCartProducts, storeProducts } from "../api/mockApi";
import {
  addProduct,
  calculateCart,
  changeQuantity,
  removeProduct,
} from "../services/cartUtils";

export type CartContextValue = CartSummary & {
  products: CartProduct[];
  loading: boolean;
  error: string | null;
  addProductToCart: (product: StoreProduct) => void;
  addCatalogProductToCart: (productId: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeProduct: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
};

export const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "hydra_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CartProduct[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    let active = true;
    getCartProducts()
      .then((initialItems) => {
        if (active) {
          setProducts((current) => (current.length ? current : initialItems));
        }
      })
      .catch(() => {
        if (active) {
          setError("We couldn’t load your cart. Please refresh and try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const addProductToCart = useCallback((product: StoreProduct) => {
    setProducts((current) => addProduct(current, product));
  }, []);

  const addCatalogProductToCart = useCallback(
    (productId: string) => {
      const product = storeProducts.find((item) => item.id === productId);
      if (product) addProductToCart(product);
    },
    [addProductToCart]
  );

  const increaseQuantity = useCallback((id: string) => {
    setProducts((current) => changeQuantity(current, id, 1));
  }, []);

  const decreaseQuantity = useCallback((id: string) => {
    setProducts((current) => changeQuantity(current, id, -1));
  }, []);

  const removeCartProduct = useCallback((id: string) => {
    setProducts((current) => removeProduct(current, id));
  }, []);

  const clearCart = useCallback(() => {
    setProducts([]);
  }, []);

  const cartCount = useMemo(
    () => products.reduce((sum, item) => sum + item.quantity, 0),
    [products]
  );

  const summary = useMemo(() => calculateCart(products), [products]);

  const value = useMemo<CartContextValue>(
    () => ({
      products,
      loading,
      error,
      addProductToCart,
      addCatalogProductToCart,
      increaseQuantity,
      decreaseQuantity,
      removeProduct: removeCartProduct,
      clearCart,
      cartCount,
      ...summary,
    }),
    [
      products,
      loading,
      error,
      addProductToCart,
      addCatalogProductToCart,
      increaseQuantity,
      decreaseQuantity,
      removeCartProduct,
      clearCart,
      cartCount,
      summary,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}