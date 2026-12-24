import type { CartProduct, StoreProduct } from "../types/cart";

const PRODUCTS_API_URL = "https://6b197f65024dcaf4a4c25202.mockapi.io/products";

export const storeProducts: StoreProduct[] = [
  {
    id: "1",
    category: "Audio",
    name: "Wireless Headphones",
    description: "Comfortable wireless headphones with clear sound and noise cancellation.",
    price: 149,
    image: `${import.meta.env.BASE_URL}1727175019_1851608.jpg`,
  },
  {
    id: "2",
    category: "Computing",
    name: "Mechanical Keyboard",
    description: "Solid aluminum keyboard with smooth switches and soft backlight.",
    price: 219,
    image: `${import.meta.env.BASE_URL}hyperx_alloy_origins_60_us_1_top_down_renamed_6_4ad0353b-41b4-45c9-8ef5-8ee2889bb384.webp`,
  },
  {
    id: "3",
    category: "Audio",
    name: "Gaming Microphone",
    description: "High-quality microphone for clear audio capture during gaming sessions.",
    price: 59,
    image: `${import.meta.env.BASE_URL}microphone.jpg`,
  },
  {
    id: "4",
    category: "Desk Setup",
    name: "Wool & Felt Desk Mat",
    description: "Soft desk mat with non-slip base to keep your workspace clean and comfortable.",
    price: 42,
    image: `${import.meta.env.BASE_URL}IMG_0074.jpg`,
  },
  {
    id: "5",
    category: "Wearables",
    name: "Titanium Smartwatch",
    description: "Clear OLED display with daily fitness tracking and long battery life.",
    price: 289,
    image: `${import.meta.env.BASE_URL}smart.jpg`,
  },
  {
    id: "6",
    category: "Audio",
    name: "Smart Speaker",
    description: "Compact 360-degree room speaker with rich sound and simple controls.",
    price: 189,
    image: `${import.meta.env.BASE_URL}speaker.jpg`,
  },
  {
    id: "7",
    category: "Computing",
    name: "Ergonomic Precision Mouse",
    description: "Smooth scroll wheel and silent clicks built for long study and work sessions.",
    price: 89,
    image: `${import.meta.env.BASE_URL}mouse.jpg`,
  },
  {
    id: "8",
    category: "Desk Setup",
    name: "Desk Balance Lamp",
    description: "Minimalist warm LED lamp with adjustable brightness for eye comfort.",
    price: 129,
    image: `${import.meta.env.BASE_URL}lamp.jpg`,
  },
];

export async function fetchProducts(): Promise<StoreProduct[]> {
  try {
    const response = await fetch(PRODUCTS_API_URL);
    if (!response.ok) {
      throw new Error("Failed to load products from MockAPI");
    }
    const data: StoreProduct[] = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : storeProducts;
  } catch {
    return storeProducts.map((product) => ({ ...product }));
  }
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 250));
  return fetchProducts();
}

export async function getCartProducts(): Promise<CartProduct[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 150));
  return [];
}