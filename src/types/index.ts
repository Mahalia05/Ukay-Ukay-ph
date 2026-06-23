// Types for Ukay Republic PH

export type ProductCondition = 'Like New' | 'Excellent' | 'Good' | 'Fair';
export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL' | 'One Size' | '36' | '37' | '38' | '39' | '40' | '41' | '42';

export type ProductCategory =
  | "Women's Tops"
  | "Men's Shirts"
  | 'Dresses'
  | 'Pants & Jeans'
  | 'Jackets & Outerwear'
  | 'Bags & Accessories'
  | 'Shoes'
  | "Kids' Clothing";

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  condition: ProductCondition;
  sizes: ProductSize[];
  images: string[];
  description: string;
  tags: string[];
  inStock: boolean;
  isNew: boolean;
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  soldCount: number;
}

export interface CartItem {
  product: Product;
  size: ProductSize;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: Date;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  barangay: string;
  city: string;
  province: string;
  zipCode: string;
}

export type PaymentMethod = 'GCash' | 'Maya' | 'COD' | 'Bank Transfer';

export interface Order {
  id: string;
  items: CartItem[];
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface FilterState {
  categories: ProductCategory[];
  conditions: ProductCondition[];
  sizes: ProductSize[];
  priceMin: number;
  priceMax: number;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular';
}
