import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { ProductFilter } from '../components/product/ProductFilter';
import type { FilterState } from '../components/product/ProductFilter';
import { ProductSort } from '../components/product/ProductSort';
import type { SortOption } from '../components/product/ProductSort';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export const Products: React.FC = () => {
  useDocumentTitle('Shop Products — NOVA');
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Compute maximum price to set limits
  const maxPriceLimit = useMemo(() => {
    return Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)));
  }, []);

  // Filter & Sort States
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    minPrice: 0,
    maxPrice: maxPriceLimit,
    rating: 0,
    inStockOnly: false,
  });
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Synchronize URL category search param if present (e.g. from nav clicks)
  const urlCategory = searchParams.get('category');
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    if (urlCategory) {
      setFilters((prev) => ({ ...prev, category: urlCategory }));
    }
  }, [urlCategory]);

  // Handle URL change when category changes in state
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    
    // Sync category to URL search param for consistency
    const params = new URLSearchParams(searchParams);
    if (newFilters.category !== 'all') {
      params.set('category', newFilters.category);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  // Perform memoized Filtering & Sorting Operations
  const processedProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // 1. Text Search Filter (name, tag, category, description)
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (filters.category !== 'all') {
      result = result.filter(
        (p) => p.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // 3. Price Filter
    result = result.filter(
      (p) => p.price >= filters.minPrice && p.price <= filters.maxPrice
    );

    // 4. Rating Filter
    if (filters.rating > 0) {
      result = result.filter((p) => p.rating >= filters.rating);
    }

    // 5. Stock Filter
    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // 6. Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Mock newer by sorting by id reversely
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'featured':
      default:
        // Featured products first
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [filters, sortBy, searchQuery, searchParams]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Shop' }]} />

      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-100 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-950 tracking-tight leading-none mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'Shop Collection'}
          </h1>
          <p className="text-zinc-500 text-sm">
            Showing {processedProducts.length} of {PRODUCTS.length} products
          </p>
        </div>

        {/* Toolbar: Sort & Filters */}
        <div className="flex items-center gap-3">
          <ProductSort value={sortBy} onChange={setSortBy} />
          
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 border border-zinc-200 text-zinc-700 hover:text-zinc-950 font-semibold text-sm rounded-lg hover:bg-zinc-50 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Main Grid & Filters Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block lg:col-span-1 bg-white border border-zinc-100 rounded-2xl p-6 shadow-2xs">
          <ProductFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            maxPriceLimit={maxPriceLimit}
          />
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3">
          <ProductGrid products={processedProducts} />
        </main>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsMobileFilterOpen(false)}
          />

          {/* Drawer Panel */}
          <div
            className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-xl flex flex-col p-6 z-10 animate-slide-left"
            style={{
              animation: 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-6">
              <h3 className="text-base font-bold text-zinc-950">Filters</h3>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-2 -mr-2 text-zinc-400 hover:text-zinc-600 focus:outline-none"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto pr-1">
              <ProductFilter
                filters={filters}
                onFilterChange={handleFilterChange}
                maxPriceLimit={maxPriceLimit}
              />
            </div>

            <div className="pt-4 border-t border-zinc-100 mt-6">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-zinc-950 text-white font-bold text-sm rounded-lg hover:bg-zinc-800 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes slideLeft {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};
