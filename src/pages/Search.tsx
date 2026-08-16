import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, Inbox } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';

export const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  useDocumentTitle(query ? `Search: "${query}" — NOVA` : 'Search — NOVA');

  // Filter products based on query
  const matchingProducts = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase().trim();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Search Results' },
        ]}
      />

      {/* Query Info Header */}
      <div className="border-b border-zinc-100 pb-5">
        <h1 className="text-3xl font-extrabold text-zinc-950 tracking-tight flex items-center gap-3">
          <SearchIcon className="w-8 h-8 text-zinc-400 flex-shrink-0" />
          {query ? `Search results for "${query}"` : 'Search Products'}
        </h1>
        {query && (
          <p className="text-zinc-500 text-sm mt-2">
            Found {matchingProducts.length} matching products
          </p>
        )}
      </div>

      {/* Results View */}
      {query.trim() === '' ? (
        <EmptyState
          icon={SearchIcon}
          title="Search NOVA Marketplace"
          description="Type in the search bar above to look up curated essentials, tech accessories, clothing, and home decor."
          actionText="Browse Catalog"
          actionPath="/products"
        />
      ) : matchingProducts.length === 0 ? (
        <div className="space-y-8">
          <EmptyState
            icon={Inbox}
            title="No Results Found"
            description={`We couldn't find any products matching "${query}". Double check your spelling or search terms.`}
            actionText="Clear Search"
            actionPath="/products"
          />
          {/* Quick recommendations */}
          <div className="pt-8 border-t border-zinc-100">
            <h3 className="text-base font-bold text-zinc-900 mb-6">Popular Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Accessories'].map((cat) => (
                <Link
                  key={cat}
                  to={`/category/${cat.toLowerCase()}`}
                  className="p-4 border border-zinc-100 rounded-xl hover:border-zinc-300 text-center font-semibold text-zinc-800 text-xs hover:text-brand-600 transition-all shadow-2xs hover:shadow-xs block"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <ProductGrid products={matchingProducts} />
      )}
    </div>
  );
};
