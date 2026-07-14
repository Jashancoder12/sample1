// ========================================
// GlowAura Cosmetics - TypeScript Types
// ========================================

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  subcategory?: string;
  images: string[];
  colors?: ProductColor[];
  rating: number;
  reviewCount: number;
  badge?: 'new' | 'bestseller' | 'sale' | 'limited';
  ingredients?: string[];
  howToUse?: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  stock: number;
  sku: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export type ProductCategory =
  | 'lipsticks'
  | 'foundation'
  | 'eyeshadow'
  | 'blush'
  | 'mascara'
  | 'skincare'
  | 'brushes'
  | 'perfumes';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: ProductColor;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  avatar?: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  images?: string[];
  helpful: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: 'beauty-tips' | 'skincare' | 'tutorials' | 'trends';
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  description: string;
  image: string;
  productCount: number;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CheckoutStep {
  id: number;
  title: string;
  description: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface FilterState {
  categories: ProductCategory[];
  priceRange: [number, number];
  ratings: number[];
  colors: string[];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';
  search: string;
}
