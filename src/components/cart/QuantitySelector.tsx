import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
  disabled?: boolean;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  max = 99,
  disabled = false,
}) => {
  const handleDecrement = () => {
    if (quantity > 1) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center border border-zinc-200 rounded-lg bg-white overflow-hidden shadow-2xs">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= 1 || disabled}
        className="p-2 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50 active:bg-zinc-100 disabled:text-zinc-300 disabled:hover:bg-transparent transition-colors cursor-pointer"
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="w-8 text-center text-sm font-semibold text-zinc-900 select-none">
        {quantity}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max || disabled}
        className="p-2 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-50 active:bg-zinc-100 disabled:text-zinc-300 disabled:hover:bg-transparent transition-colors cursor-pointer"
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
