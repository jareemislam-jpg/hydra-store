import { useMemo, useState } from 'react';
import type { Product } from '../data/products';

export const categories = [
  'All Products',
  'Audio',
  'Computing',
  'Desk Setup',
  'Wearables',
] as const;

export type ProductFilterCategory = (typeof categories)[number];

export function useProductFilters(products: Product[], isOffersOnly: boolean) {
  const [selectedCategory, setSelectedCategory] = useState<ProductFilterCategory>('All Products');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Products' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesOffer = !isOffersOnly || Boolean(product.oldPrice);

      return matchesCategory && matchesSearch && matchesOffer;
    });
  }, [products, selectedCategory, searchQuery, isOffersOnly]);

  return {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredProducts,
  };
}