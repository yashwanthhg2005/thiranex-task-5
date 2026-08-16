import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { EmptyState } from '../components/ui/EmptyState';
import { RatingStars } from '../components/product/RatingStars';
import { Link } from 'react-router-dom';

export const Wishlist: React.FC = () => {
  useDocumentTitle('My Wishlist — NOVA');
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();

  const handleMoveToCart = (product: any) => {
    const defaultColor = product.colors[0] || 'Default';
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    moveToCart(product, defaultColor, defaultSize);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-16 space-y-6 text-left animate-page-enter" style={{ animation: 'page-enter-active 0.3s ease-out forwards' }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Wishlist' }]} />

      {/* Title Header */}
      <div className="border-b border-zinc-100 pb-5">
        <h1 className="text-3xl font-extrabold text-zinc-950 tracking-tight leading-none mb-2">
          My Wishlist
        </h1>
        <p className="text-zinc-500 text-sm">
          You have {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved in your wishlist.
        </p>
      </div>

      {/* Wishlist Items List */}
      {wishlistItems.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Browse our collection and tap the heart icon on products you love to save them here for later."
          actionText="Browse Shop"
          actionPath="/products"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => {
            const discount = product.originalPrice > product.price
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;

            return (
              <div
                key={product.id}
                className="group relative bg-white border border-zinc-100 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-zinc-200 transition-all duration-350 flex flex-col h-full"
              >
                {/* Product Image */}
                <div className="relative aspect-square w-full bg-zinc-50 overflow-hidden">
                  {/* Badges */}
                  <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 pointer-events-none">
                    {discount > 0 && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-brand-50 text-brand-600 border border-brand-100">
                        -{discount}%
                      </span>
                    )}
                    {!product.inStock && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200">
                        Sold Out
                      </span>
                    )}
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full border border-zinc-100 shadow-xs text-zinc-400 hover:text-rose-600 hover:scale-105 transition-all focus:outline-none"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {/* actual img */}
                  <Link to={`/products/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                </div>

                {/* Details */}
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-xs text-zinc-400 uppercase tracking-wider mb-1">
                    {product.category}
                  </span>
                  <Link
                    to={`/products/${product.id}`}
                    className="text-sm font-semibold text-zinc-800 hover:text-zinc-950 transition-colors line-clamp-1 mb-1"
                  >
                    {product.name}
                  </Link>

                  <div className="mb-3">
                    <RatingStars rating={product.rating} reviewCount={product.reviewCount} showText={true} size={12} />
                  </div>

                  {/* Prices & Actions */}
                  <div className="flex flex-col mt-auto pt-3 border-t border-zinc-50 gap-3">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-bold text-zinc-950">
                        ${product.price.toFixed(2)}
                      </span>
                      {discount > 0 && (
                        <span className="text-xs text-zinc-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {product.inStock ? (
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="w-full py-2 bg-zinc-950 text-white hover:bg-zinc-800 transition-colors rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-98"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Cart
                      </button>
                    ) : (
                      <span className="text-center text-xs font-semibold text-zinc-400 py-2 border border-zinc-100 rounded-lg bg-zinc-50 italic">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
