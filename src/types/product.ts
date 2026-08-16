export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProductSpecification {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  originalPrice: number; // For discount display
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  colors: string[];
  sizes?: string[];
  inStock: boolean;
  featured: boolean;
  tags: string[];
  specifications: ProductSpecification[];
  features?: string[];
  reviews?: Review[];
}

export type Category = 'Electronics' | 'Fashion' | 'Home' | 'Beauty' | 'Sports' | 'Accessories';
