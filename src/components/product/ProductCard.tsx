import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types/product';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);

  const favorited = isInWishlist(product.id);
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultColor = product.colors[0] || 'Default';
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    addToCart(product, 1, defaultColor, defaultSize);
  };

  // Determine which image to show
  const currentImage = isHovered && product.images.length > 1
    ? product.images[1]
    : product.image;

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white border border-zinc-100 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-zinc-200 transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Product Image Area */}
      <div className="relative aspect-square w-full bg-zinc-50 overflow-hidden">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
          {discount > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-brand-50 text-brand-600 border border-brand-100">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200">
              Sold Out
            </span>
          )}
          {product.featured && product.inStock && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-950 text-white">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist Trigger */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full border border-zinc-100 shadow-xs text-zinc-400 hover:text-rose-600 hover:scale-105 transition-all focus:outline-none"
          aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${favorited ? 'fill-rose-500 text-rose-500' : 'text-zinc-400'}`}
          />
        </button>

        {/* Actual Image */}
        <img
          src={currentImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Product Info Section */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category */}
        <Link
          to={`/category/${product.category.toLowerCase()}`}
          onClick={(e) => e.stopPropagation()}
          className="text-xs font-medium text-zinc-400 hover:text-brand-600 transition-colors uppercase tracking-wider mb-1"
        >
          {product.category}
        </Link>

        {/* Product Name */}
        <h3 className="text-sm font-semibold text-zinc-800 group-hover:text-zinc-950 transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="mb-2">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} showText={true} size={13} />
        </div>

        {/* Price & Action Section */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-zinc-50">
          <div className="flex flex-col">
            {discount > 0 && (
              <span className="text-xs text-zinc-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-sm font-bold text-zinc-950">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Add to Cart Button */}
          {product.inStock ? (
            <button
              onClick={handleAddToCartClick}
              className="p-2 bg-zinc-950 text-white rounded-lg hover:bg-zinc-800 active:scale-95 transition-all shadow-xs"
              aria-label="Add to cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs font-medium text-zinc-400 italic">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
