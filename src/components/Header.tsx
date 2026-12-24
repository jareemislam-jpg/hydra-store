import { Link } from 'react-router-dom';

interface HeaderProps {
  cartCount: number;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({ cartCount, darkMode, toggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-y-3">
        
        {/* Logo (SVG) */}
        <Link to="/" className="flex items-center gap-2 text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M14 13V27M26 13V27M14 20H26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <span>Hydra <span className="text-blue-600 dark:text-blue-400">Store</span></span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 md:order-3">
          <button
            onClick={toggleDarkMode}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
            title="Toggle Dark Mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <Link
            to="/cart"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            title="Cart"
          >
            🛒
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/login"
            className="px-3 py-1.5 sm:px-4 border border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
          >
            Logout - Login
          </Link>
        </div>

        {/* Navigation */}
        <nav className="w-full md:w-auto flex items-center justify-center gap-4 sm:gap-6 text-sm font-medium text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-800 pt-2 md:border-0 md:pt-0 md:order-2">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</Link>
          <Link to="/products" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Products</Link>
          <Link to="/products?offers=true" className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 px-3 py-1 rounded-full hover:bg-green-200 dark:hover:bg-green-900/60 transition">Offers</Link>
          <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About</Link>
        </nav>

      </div>
    </header>
  );
}