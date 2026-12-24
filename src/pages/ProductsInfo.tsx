import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../data/products';
import FirstDiv from '../components/products_info_components/first_div';
import SecondDiv from '../components/products_info_components/second_div';
import ThirdDiv from '../components/products_info_components/third_div';
import FourthDiv from '../components/products_info_components/fourth_div';

interface ProductsInfoProps {
  addToCart?: (product: Product) => void;
}

const ProductsInfo = ({ addToCart }: ProductsInfoProps) => {
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <main className="flex-grow flex items-center justify-center py-16">
        <p className="text-gray-500 dark:text-gray-400">Loading product details...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex-grow flex items-center justify-center py-16">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </main>
    );
  }

  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <main className="flex-grow flex items-center justify-center py-16">
        <p className="text-gray-500 dark:text-gray-400">Product not found.</p>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center w-full">
      <section className="flex flex-col items-center">
        <div className="flex flex-col items-center p-5 gap-3">
          <FirstDiv product={product} addToCart={addToCart} />

          <div className="flex flex-col lg:flex-row justify-center gap-5 rounded-2xl w-full max-w-6xl">
            <SecondDiv />
            <ThirdDiv />
          </div>

          <FourthDiv />
        </div>
      </section>
    </main>
  );
};

export default ProductsInfo;