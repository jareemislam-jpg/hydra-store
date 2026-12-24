import { Link } from 'react-router-dom';

export default function StoreFeatures() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white dark:bg-gray-900 p-8 border border-gray-200 dark:border-gray-800 rounded-xl">
      <Link to="/shipping" className="block hover:opacity-80 transition">
        <div className="text-2xl mb-3">🚚</div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-1">Fast Delivery</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Quick shipping to your door with live order tracking.
        </p>
      </Link>

      <Link to="/warranty" className="block hover:opacity-80 transition">
        <div className="text-2xl mb-3">🛡️</div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-1">2-Year Warranty</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Free replacement if you face any technical issues.
        </p>
      </Link>

      <div>
        <div className="text-2xl mb-3">⭐</div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-1">Good Quality</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Built with durable materials made to last.
        </p>
      </div>
    </div>
  );
}