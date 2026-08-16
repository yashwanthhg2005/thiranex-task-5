import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Heart, ShoppingBag, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { SearchBar } from '../navigation/SearchBar';
import { MobileMenu } from './MobileMenu';
import { CATEGORIES } from '../../data/products';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCategoriesDropdownOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 border-b border-zinc-100 transition-all select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Mobile Hamburger & Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-zinc-600 hover:text-zinc-950 focus:outline-none"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>
          
          <Link to="/" className="text-xl font-bold tracking-widest text-zinc-950 flex items-center gap-1.5">
            <span className="bg-zinc-950 text-white px-2 py-0.5 rounded-md font-extrabold text-sm">N</span>
            <span className="hidden sm:inline font-heading uppercase text-base tracking-wider">Nova</span>
          </Link>
        </div>

        {/* Desktop Main Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link
            to="/"
            className={`hover:text-zinc-950 transition-colors ${
              location.pathname === '/' ? 'text-zinc-950 font-semibold' : ''
            }`}
          >
            Home
          </Link>
          <Link
            to="/products"
            className={`hover:text-zinc-950 transition-colors ${
              location.pathname === '/products' ? 'text-zinc-950 font-semibold' : ''
            }`}
          >
            Shop
          </Link>

          {/* Categories Hover Menu */}
          <div
            className="relative"
            onMouseEnter={() => setIsCategoriesDropdownOpen(true)}
            onMouseLeave={() => setIsCategoriesDropdownOpen(false)}
          >
            <button
              className="flex items-center gap-1 hover:text-zinc-950 transition-colors cursor-pointer py-2 focus:outline-none"
              aria-expanded={isCategoriesDropdownOpen}
            >
              Categories
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {isCategoriesDropdownOpen && (
              <div className="absolute top-full -left-4 w-56 bg-white border border-zinc-100 shadow-xl rounded-xl py-2 z-50 animate-fade-in">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.name}
                    to={`/category/${cat.name.toLowerCase()}`}
                    className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`hover:text-zinc-950 transition-colors ${
              location.pathname === '/about' ? 'text-zinc-950 font-semibold' : ''
            }`}
          >
            About
          </Link>
        </nav>

        {/* Center Search bar (Desktop) */}
        <div className="hidden md:block flex-grow max-w-sm mx-4">
          <SearchBar />
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-3">
          {/* Wishlist Link */}
          <Link
            to="/wishlist"
            className="relative p-2 text-zinc-500 hover:text-zinc-950 transition-colors"
            aria-label="View Wishlist"
          >
            <Heart className="w-5.5 h-5.5" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-zinc-950 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart Link */}
          <Link
            to="/cart"
            className="relative p-2 text-zinc-500 hover:text-zinc-950 transition-colors"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-600 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar (Appears under header for mobile devices) */}
      <div className="md:hidden px-4 pb-3 flex items-center">
        <SearchBar />
      </div>

      {/* Mobile Sidebar Navigation */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
};
