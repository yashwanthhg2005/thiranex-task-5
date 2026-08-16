import React from 'react';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'newest';

interface ProductSortProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
}

export const ProductSort: React.FC<ProductSortProps> = ({ value, onChange }) => {
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as SortOption);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-select" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider whitespace-nowrap">
        Sort By
      </label>
      <div className="relative">
        <select
          id="sort-select"
          value={value}
          onChange={handleSortChange}
          className="appearance-none bg-white border border-zinc-200 text-zinc-800 text-sm rounded-lg pl-4 pr-10 py-2 focus:border-zinc-500 focus:outline-none cursor-pointer transition-colors shadow-xs"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Highest Rated</option>
          <option value="newest">Newest</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
