interface ProductsHeaderProps {
  isOffersOnly: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function ProductsHeader({
  isOffersOnly,
  searchQuery,
  onSearchChange,
}: ProductsHeaderProps) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-800 pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          {isOffersOnly ? 'Special Offers' : 'All Products'}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {isOffersOnly
            ? 'Save big on our discounted tech and desk accessories'
            : 'Browse our collection of tech and desk accessories'}
        </p>
      </div>

      <div className="w-full md:w-72">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-blue-600"
        />
      </div>
    </div>
  );
}