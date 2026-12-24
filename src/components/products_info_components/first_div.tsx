import { Link } from 'react-router-dom';
import type { Product } from '../../data/products';

interface FirstDivProps {
  product: Product;
  addToCart?: (product: Product) => void;
}

const FirstDiv = ({ product, addToCart }: FirstDivProps) => {
  return (
    <div className="flex flex-col lg:flex-row bg-white dark:bg-gray-900 p-5 rounded-2xl w-full max-w-6xl border border-gray-200 dark:border-gray-800">
      <div className="flex flex-row justify-center items-center lg:w-1/2">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-[400px] w-full h-auto object-contain"
        />
      </div>

      <div className="flex flex-col p-5 gap-8 lg:w-1/2">
        <h6 className="text-blue-700 dark:text-blue-400 font-bold uppercase">
          {product.category}
        </h6>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          {product.name}
        </h1>

        <div className="flex flex-row items-center gap-3">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            ${product.price}
          </h1>
          <h4 className="text-orange-400 bg-orange-100 dark:bg-orange-950/50 font-bold rounded-2xl px-2 py-1">
            ★ 4.9
          </h4>
        </div>

        <div className="text-gray-500 dark:text-gray-400">
          {product.description}
        </div>

        <div className="flex flex-row gap-2 justify-center lg:justify-start">
          <button
            id="addToBagBtn"
            onClick={() => addToCart?.(product)}
            className="bg-blue-600 hover:bg-blue-900 transition-colors w-[70%] h-[50px] rounded-lg text-white font-bold cursor-pointer"
          >
            Add to Shopping Bag
          </button>
          <Link
            to="/shipping"
            className="bg-white dark:bg-gray-800 hover:bg-blue-50 hover:border-blue-700 hover:text-blue-600 transition-colors w-[30%] h-[50px] rounded-lg text-black dark:text-white font-bold border border-gray-200 dark:border-gray-700 flex items-center justify-center"
          >
            Shipping Policy
          </Link>
        </div>

        <div className="flex flex-row flex-wrap justify-start gap-5 text-gray-500 dark:text-gray-400">
          <span>✓ In Stock & Ready to Ship</span>
          <span>✓ 30-Day Risk-Free Trial</span>
          <span>✓ Carbon-Neutral</span>
        </div>
      </div>
    </div>
  );
};

export default FirstDiv;