import React from 'react';
import { Star, RefreshCw } from 'lucide-react';
import { CATEGORIES } from '../../data/products';

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStockOnly: boolean;
}

interface ProductFilterProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  maxPriceLimit: number;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  filters,
  onFilterChange,
  maxPriceLimit,
}) => {
  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filters, category });
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, maxPrice: Number(e.target.value) });
  };

  const handleRatingChange = (rating: number) => {
    onFilterChange({ ...filters, rating: filters.rating === rating ? 0 : rating });
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, inStockOnly: e.target.checked });
  };

  const handleReset = () => {
    onFilterChange({
      category: 'all',
      minPrice: 0,
      maxPrice: maxPriceLimit,
      rating: 0,
      inStockOnly: false,
    });
  };

  return (
    <div className="space-y-6">
      {/* Reset Button */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
        <h3 className="font-semibold text-zinc-900 text-base">Filters</h3>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-800 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-semibold text-zinc-800 text-sm mb-3">Categories</h4>
        <div className="space-y-1">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
              filters.category === 'all'
                ? 'bg-zinc-950 text-white font-medium'
                : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryChange(cat.name)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                filters.category === cat.name
                  ? 'bg-zinc-950 text-white font-medium'
                  : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-zinc-800 text-sm">Max Price</h4>
          <span className="text-sm font-bold text-zinc-900">${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="0"
          max={maxPriceLimit}
          step="5"
          value={filters.maxPrice}
          onChange={handlePriceRangeChange}
          className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-950 focus:outline-none"
        />
        <div className="flex justify-between text-xs text-zinc-400 mt-1">
          <span>$0</span>
          <span>${maxPriceLimit}</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <h4 className="font-semibold text-zinc-800 text-sm mb-3">Minimum Rating</h4>
        <div className="flex items-center gap-1.5">
          {[4, 3, 2, 1].map((stars) => (
            <button
              key={stars}
              onClick={() => handleRatingChange(stars)}
              className={`flex-1 py-2 px-1 border rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                filters.rating === stars
                  ? 'bg-brand-50 border-brand-200 text-brand-700'
                  : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800'
              }`}
            >
              <span>{stars}</span>
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>+</span>
            </button>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div className="pt-2">
        <label className="flex items-center gap-3 cursor-pointer group select-none">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={handleStockChange}
              className="peer sr-only"
            />
            <div className="w-5 h-5 bg-white border border-zinc-200 rounded-md peer-checked:bg-zinc-950 peer-checked:border-zinc-950 transition-all flex items-center justify-center">
              <svg
                className="w-3 h-3 text-white stroke-2 hidden peer-checked:block"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <span className="text-sm text-zinc-600 group-hover:text-zinc-900 transition-colors">
            In Stock Only
          </span>
        </label>
      </div>
    </div>
  );
};
