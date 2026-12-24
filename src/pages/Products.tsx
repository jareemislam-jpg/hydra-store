import { useSearchParams } from 'react-router-dom';
import type { Product } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import { useProductFilters } from '../hooks/useProductFilters';
import ProductsHeader from '../components/products_components/ProductsHeader';
import CategoryFilter from '../components/products_components/CategoryFilter';
import ProductsGrid from '../components/products_components/ProductsGrid';

interface ProductsProps {
  addToCart: (product: Product) => void;
}

export default function Products({ addToCart }: ProductsProps) {
  const { products, loading, error } = useProducts();
  const [searchParams] = useSearchParams();
  const isOffersOnly = searchParams.get('offers') === 'true';

  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    filteredProducts,
  } = useProductFilters(products, isOffersOnly);

  return (
    <main className="flex-grow">
      <section className="max-w-6xl mx-auto px-4 py-12">
        <ProductsHeader
          isOffersOnly={isOffersOnly}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <ProductsGrid
          products={filteredProducts}
          loading={loading}
          error={error}
          addToCart={addToCart}
        />
      </section>
    </main>
  );
}