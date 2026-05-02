/**
 * Shared TypeScript types for fujiShops. These mirror the entities defined
 * in the Laravel API so frontend and backend speak the exact same shapes.
 *
 * Conventions:
 * - Properties use camelCase (the API serializes snake_case → camelCase via
 *   the Spatie/laravel-data or a Resource transformer).
 * - Money fields are decimals returned as plain numbers (decimal(10,2)).
 * - Timestamps are ISO strings.
 */

// ============================================================================
// Catalog
// ============================================================================

export type ProductStatus = "active" | "draft" | "archived";

export interface Category {
  id: number;
  parentId: number | null;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductImage {
  id: number;
  path: string;
  altText: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ProductVariant {
  id: number;
  productId: number;
  size?: string;
  color?: string;
  sku: string;
  priceModifier: number;
  stock: number;
}

export interface Product {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  status: ProductStatus;
  rating: number;
  reviewCount: number;
  badges?: string[];
  images: ProductImage[];
  variants?: ProductVariant[];
  sizes?: string[];
  colorOptions?: { label: string; color: string }[];
}

// ============================================================================
// Cart & Wishlist
// ============================================================================

export interface CartItem {
  /** cart_items.id from the API; absent on optimistic local items. */
  id?: number;
  productId: number;
  variantId: number | null;
  name: string;
  slug: string;
  priceSnapshot: number;
  quantity: number;
  imagePath: string;
  variantLabel?: string;
}

export interface Cart {
  id: number | null; // null for unsaved guest cart
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}

// ============================================================================
// Orders
// ============================================================================

export type OrderStatus =
  | "pending"
  | "paid"
  | "fulfilled"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Address {
  id?: number;
  label?: string;
  recipientName: string;
  phone: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

export interface OrderTotals {
  subtotal: number;
  tax: number;
  shippingFee: number;
  discount: number;
  total: number;
}

export interface Order extends OrderTotals {
  orderNumber: string;
  status: OrderStatus;
  items: CartItem[];
  currency: string;
  shippingAddress: Address;
  billingAddress: Address;
  placedAt: string;
}

// ============================================================================
// Auth & Users
// ============================================================================

export type UserRole = "customer" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

// ============================================================================
// Coupons
// ============================================================================

export type CouponType = "percentage" | "fixed";

export interface Coupon {
  id: number;
  code: string;
  type: CouponType;
  value: number;
  minOrderAmount?: number;
  maxUses?: number;
  usedCount: number;
  validFrom?: string;
  validUntil?: string;
  isActive: boolean;
}

// ============================================================================
// Reviews
// ============================================================================

export interface Review {
  id: number;
  productId: number;
  userId: number;
  orderId: number;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  isApproved: boolean;
  createdAt: string;
}

// ============================================================================
// API envelopes
// ============================================================================

export interface PaginationMeta {
  currentPage: number;
  perPage: number;
  total: number;
  lastPage: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: { pagination?: PaginationMeta };
  message?: string;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
