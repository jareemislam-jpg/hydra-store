import type { Product } from '../../data/products';
import ProductCard from './ProductCard';

interface ProductsGridProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  addToCart: (product: Product) => void;
}

export default function ProductsGrid({
  products,
  loading,
  error,
  addToCart,
}: ProductsGridProps) {
  if (loading) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-12">
        Loading products...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-600 dark:text-red-400 py-12">
        {error}
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-12">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
}