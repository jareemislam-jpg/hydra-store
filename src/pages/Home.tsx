import type { Product } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import BannerSection from '../components/home_components/BannerSection';
import FeaturedProducts from '../components/home_components/FeaturedProducts';
import StoreFeatures from '../components/home_components/StoreFeatures';
//import { Navigate } from 'react-router-dom';

interface HomeProps {
  addToCart: (product: Product) => void;
}

export default function Home({ addToCart }: HomeProps) {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 3);

  
  return (
    <main className="flex-grow">
      <BannerSection />

      <section id="featured" className="max-w-6xl mx-auto px-4 py-12 scroll-mt-16">
        <FeaturedProducts
          products={featuredProducts}
          loading={loading}
          error={error}
          addToCart={addToCart}
        />
        <StoreFeatures />
      </section>
    </main>
  );
}