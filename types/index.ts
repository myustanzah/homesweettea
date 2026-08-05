export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'food' | 'drinks' | 'dessert';
  rating: number;
  reviews: number;
  isPopular?: boolean;
  isFeatured?: boolean;
  isBestDrink?: boolean;
  preparationTime?: string;
  calories?: number;
  tags?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = 'all' | 'food' | 'drinks' | 'dessert';

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  location: string;
  date: string;
}

export interface CheckoutForm {
  fullName: string;
  address: string;
  phone: string;
  paymentMethod: 'credit' | 'debit' | 'cash' | 'ewallet';
  notes?: string;
}