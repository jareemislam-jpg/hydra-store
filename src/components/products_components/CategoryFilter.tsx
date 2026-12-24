import type { ProductFilterCategory } from '../../hooks/useProductFilters';

interface CategoryFilterProps {
  categories: readonly ProductFilterCategory[];
  selectedCategory: ProductFilterCategory;
  onSelectCategory: (category: ProductFilterCategory) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`px-4 py-1.5 rounded-full text-sm transition cursor-pointer whitespace-nowrap ${
            selectedCategory === cat
              ? 'font-semibold bg-blue-600 text-white'
              : 'font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
