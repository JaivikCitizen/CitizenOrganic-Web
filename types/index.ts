import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

// Product Types (matching your existing interface)
export interface Product {
  _id: string;
  name: string;
  image: string;
  price: number;
  farmerName: string;
  category: string;
  subCategory?: string;
  farmerDetails: string;
  productDetails: string;
  unit: string;
  inStock: boolean;
}

// Cart Types (matching your existing interface)
export interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  unit: string;
  inStock: boolean;
}

// User Types (matching your User model)
export interface User {
  _id: string;
  fullName: string;
  email: string;
  mobile?: string;
  address?: string;
  pincode?: string;
  password?: string;
  profileImage?: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isActive: boolean;
  role: 'user' | 'admin' | 'moderator';
  authProvider: 'credentials' | 'google' | 'mobile';
  googleId?: string;
  profileComplete: boolean;
  lastLogin?: Date;
  loginAttempts: number;
  lockUntil?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  subtotal: number;
}

export interface ShippingAddress {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  pincode: string;
  landmark?: string;
}

export interface OrderSummary {
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId?: string;
  customerInfo: {
    name: string;
    email: string;
    mobile: string;
  };
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  orderSummary: OrderSummary;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'cod' | 'online' | 'upi';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderDate: Date;
  expectedDelivery: Date;
  deliveredAt?: Date;
  notes?: string;
  trackingInfo?: {
    trackingNumber?: string;
    carrier?: string;
    trackingUrl?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  limit: number;
}

export interface OrdersResponse {
  orders: Order[];
  pagination: PaginationInfo;
}

// Form Types
export interface CheckoutFormData {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  pincode: string;
  landmark: string;
  paymentMethod: 'cod' | 'online' | 'upi';
  notes: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

// Error Types
export interface ValidationError {
  field: string;
  message: string;
}

export interface FormErrors {
  [key: string]: string;
}