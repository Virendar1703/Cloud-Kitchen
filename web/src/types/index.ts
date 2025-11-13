export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'customer' | 'kitchen_owner' | 'admin';
  isActive: boolean;
  subscription?: Subscription;
}

export interface Subscription {
  id: string;
  plan: 'free_trial' | 'monthly' | 'yearly';
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  price: number;
  autoRenew: boolean;
}

export interface Kitchen {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
  foodItems?: FoodItem[];
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image?: string;
  category: 'appetizer' | 'main_course' | 'dessert' | 'beverage' | 'snack';
  isAvailable: boolean;
  isVegetarian: boolean;
  allergens?: string[];
  preparationTime: number;
  kitchen: Kitchen;
  kitchenId: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role?: 'customer' | 'kitchen_owner';
}
