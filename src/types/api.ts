export type UUID = string;
export type ISO8601 = string;

export interface User {
  id: number;
  email: string;
  name: string | null;
  role: 'basic' | 'aiplus' | 'admin' | 'analytics' | 'observability' | 'reinforced-learning' | 'customer';
  subscriptionPlan: 'BASIC' | 'AI_PLUS';
}

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  imageUrl?: string;
  rating: number;
  reviewCount: number;
  category?: string;
  brand?: string;
  inStock: boolean;
}

export interface RecommendationExplanation {
  summary: string;
  componentScores?: {
    budgetFit?: number;
    quality?: number;
    brandPreference?: number;
    deliverySpeed?: number;
    ratings?: number;
  };
}

export interface Recommendation {
  product: Product;
  score: number;
  explanation?: RecommendationExplanation;
}

export interface CartItem {
  id: number;
  productId: number;
  product: Product;
  quantity: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  subtotal: number;
  total: number;
  currency: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  imageUrl?: string;
}

export interface Order {
  id: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  total: number;
  currency: string;
  createdAt: ISO8601;
  trackingUrl?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}
