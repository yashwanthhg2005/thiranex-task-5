import React from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, Info, Compass, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../data/products';
import { useWishlist } from '../../context/WishlistContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { wishlistItems } = useWishlist();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl flex flex-col p-6 z-10 transition-transform duration-300 animate-slide-right"
        style={{
          animation: 'slideRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-zinc-100">
          <Link to="/" onClick={onClose} className="text-lg font-bold text-zinc-950 tracking-widest flex items-center gap-2">
            <span className="bg-zinc-950 text-white px-2 py-0.5 rounded-md font-extrabold text-sm">N</span>
            NOVA
          </Link>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-zinc-400 hover:text-zinc-600 focus:outline-none"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Links */}
        <div className="flex-grow overflow-y-auto py-6 space-y-6">
          {/* Main Pages */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Navigation</h4>
            <div className="flex flex-col gap-3 font-semibold text-zinc-800 text-sm">
              <Link to="/" onClick={onClose} className="hover:text-zinc-950 flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-zinc-400" /> Home
              </Link>
              <Link to="/products" onClick={onClose} className="hover:text-zinc-950 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-zinc-400" /> Shop All
              </Link>
              <Link to="/about" onClick={onClose} className="hover:text-zinc-950 flex items-center gap-2.5">
                <Info className="w-4 h-4 text-zinc-400" /> About NOVA
              </Link>
              <Link to="/wishlist" onClick={onClose} className="hover:text-zinc-950 flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-zinc-400" /> Wishlist
                </span>
                {wishlistItems.length > 0 && (
                  <span className="bg-rose-50 text-rose-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Shop Categories</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-zinc-700">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/category/${cat.name.toLowerCase()}`}
                  onClick={onClose}
                  className="p-3 bg-zinc-50 rounded-lg hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-zinc-100 text-xs text-zinc-400 text-center">
          © {new Date().getFullYear()} NOVA Marketplace.
        </div>
      </div>
      <style>{`
        @keyframes slideRight {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};
