import type { Product } from './product';

export interface CartItem {
  id: string; // Composite ID: `${productId}-${selectedColor}-${selectedSize || ''}`
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}
