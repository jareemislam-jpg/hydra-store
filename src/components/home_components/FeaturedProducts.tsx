import { Link } from 'react-router-dom';
import type { Product } from '../../data/products';

interface FeaturedProductsProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  addToCart: (product: Product) => void;
}

export default function FeaturedProducts({
  products,
  loading,
  error,
  addToCart,
}: FeaturedProductsProps) {
  return (
    <>
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Check out some of our most popular items
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12 mb-16">
          Loading featured products...
        </p>
      ) : error ? (
        <p className="text-center text-red-600 dark:text-red-400 py-12 mb-16">
          {error}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <Link to={`/products-info/${product.id}`} className="flex flex-col flex-grow group">
                <div className="h-52 w-full bg-white overflow-hidden p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="px-5 pt-5 flex flex-col flex-grow">
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase mb-1">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-800">
                    <div>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        ${product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 dark:text-gray-500 line-through ml-1">
                          ${product.oldPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">
                      ★ {product.rating ?? 4.8}
                    </span>
                  </div>
                </div>
              </Link>
              <div className="p-5 pt-4">
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-semibold py-2.5 rounded-lg hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}