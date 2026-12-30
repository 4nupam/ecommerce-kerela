import type { Product } from '@/types';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Everyday Canvas Backpack',
    price: 54.95,
    description: 'Durable water-resistant backpack built for commuting and weekend trips.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    rating: { rate: 4.5, count: 120 },
  },
  {
    id: 2,
    title: 'Minimalist Ceramic Watch',
    price: 129.0,
    description: 'Clean analog timepiece with sapphire crystal glass.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg',
    rating: { rate: 4.8, count: 84 },
  },
  {
    id: 3,
    title: 'Wireless Noise-Canceling Headphones',
    price: 89.5,
    description: 'Comfortable over-ear headphones with 30-hour battery life.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg',
    rating: { rate: 4.2, count: 210 },
  },
];

export const mockCategories: string[] = [
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing",
];
