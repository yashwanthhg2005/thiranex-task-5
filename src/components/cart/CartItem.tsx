import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '../../types/cart';
import { useCart } from '../../context/CartContext';
import { QuantitySelector } from './QuantitySelector';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, selectedColor, selectedSize, id: cartItemId } = item;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-b border-zinc-100 last:border-b-0">
      {/* Product Information */}
      <div className="flex items-center gap-4 flex-grow">
        <div className="w-20 h-20 bg-zinc-50 rounded-xl overflow-hidden flex-shrink-0 border border-zinc-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="min-w-0">
          <Link
            to={`/products/${product.id}`}
            className="text-sm font-semibold text-zinc-900 hover:text-brand-600 transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-xs text-zinc-400 mt-0.5 capitalize">{product.category}</p>
          
          {/* Options */}
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <span className="font-medium">Color:</span> {selectedColor}
            </span>
            {selectedSize && (
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <span className="font-medium">Size:</span> {selectedSize}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Controls & Price */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
        {/* Quantity controller */}
        <QuantitySelector
          quantity={quantity}
          onChange={(newQty) => updateQuantity(cartItemId, newQty)}
        />

        {/* Pricing & Delete */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-sm font-bold text-zinc-950 block">
              ${(product.price * quantity).toFixed(2)}
            </span>
            {quantity > 1 && (
              <span className="text-[10px] text-zinc-400 block">
                (${product.price.toFixed(2)} each)
              </span>
            )}
          </div>

          <button
            onClick={() => removeFromCart(cartItemId)}
            className="p-2 text-zinc-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
