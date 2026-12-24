import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12 mt-auto transition-colors">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">

          <div>
            <Link to="/" className="text-lg font-bold text-gray-900 dark:text-white block mb-3">
              Hydra <span className="text-blue-600 dark:text-blue-400">Store</span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Simple tech and desk accessories for everyday use.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-3">Links</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/products" className="hover:text-blue-600 dark:hover:text-blue-400 transition">All Products</Link></li>
              <li><a href="/#featured" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Featured</a></li>
              <li><Link to="/products?offers=true" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Offers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-3">Help</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/shipping" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Shipping</Link></li>
              <li><Link to="/warranty" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Warranty</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400 gap-4">
          <p>© 2026 Hydra Store. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-800 dark:hover:text-gray-200 transition">Privacy</a>
            <a href="#" className="hover:text-gray-800 dark:hover:text-gray-200 transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}