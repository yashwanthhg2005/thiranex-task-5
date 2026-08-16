import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';
import { ShoppingBag } from 'lucide-react';

export const Category: React.FC = () => {
  const { category } = useParams<{ category: string }>();

  // Find category details
  const categoryInfo = useMemo(() => {
    if (!category) return null;
    return CATEGORIES.find(
      (c) => c.name.toLowerCase() === category.toLowerCase()
    ) || null;
  }, [category]);

  useDocumentTitle(categoryInfo ? `${categoryInfo.name} — NOVA` : 'Category Not Found — NOVA');

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (!categoryInfo) return [];
    return PRODUCTS.filter(
      (p) => p.category.toLowerCase() === categoryInfo.name.toLowerCase()
    );
  }, [categoryInfo]);

  if (!categoryInfo) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 text-left">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Category Not Found' }]} />
        <EmptyState
          icon={ShoppingBag}
          title="Category Not Found"
          description="The category you are looking for does not exist or has been removed."
          actionText="Browse All Shop"
          actionPath="/products"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Home', path: '/' },
          { label: 'Shop', path: '/products' },
          { label: categoryInfo.name },
        ]}
      />

      {/* Category Header */}
      <div className="relative rounded-2xl overflow-hidden py-12 px-6 md:px-12 bg-zinc-950 text-white mb-8 border border-zinc-900 shadow-xs">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="max-w-xl relative space-y-3">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-heading leading-tight mb-2">
            {categoryInfo.name}
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {categoryInfo.description}
          </p>
        </div>
      </div>

      {/* Product List Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-6">
        <h2 className="text-lg font-bold text-zinc-900">
          Showing {filteredProducts.length} items
        </h2>
        <Link
          to={`/products?category=${encodeURIComponent(categoryInfo.name)}`}
          className="text-xs font-semibold text-brand-600 hover:text-brand-850 hover:underline transition-colors"
        >
          Open in Full Catalog (with Filters)
        </Link>
      </div>

      {/* Products Grid */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
};
