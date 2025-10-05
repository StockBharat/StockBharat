export interface Product {
  id: string;
  name: string;
  description: string;
  base_price: number;
  max_discount: number;
  total_units: number;
  current_units: number;
  image_url: string;
  images: string[];
  category: string;
  status: 'active' | 'paused' | 'completed';
  cycle_start_date: string;
  created_at: string;
}

export interface StockOrder {
  id: string;
  user_id: string;
  product_id: string;
  joined_at_unit: number;
  current_discount: number;
  final_discount?: number;
  final_price?: number;
  status: 'waiting' | 'payment_pending' | 'paid' | 'delivered' | 'withdrawn' | 'refunded';
  payment_status: 'unpaid' | 'paid' | 'refunded';
  delivery_date?: string;
  withdrawal_until?: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  stock_order_id: string;
  amount: number;
  payment_method: 'razorpay' | 'stripe' | 'wallet';
  transaction_id?: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'stock_update' | 'payment' | 'delivery' | 'withdrawal' | 'system';
  is_read: boolean;
  metadata: Record<string, any>;
  created_at: string;
}

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url?: string;
  joined_stocks: string[];
  wallet_balance: number;
  created_at: string;
  updated_at: string;
}

export interface ProductWithDiscount extends Product {
  currentDiscount: number;
  discountedPrice: number;
  spotsLeft: number;
  isClosingSoon: boolean;
}
