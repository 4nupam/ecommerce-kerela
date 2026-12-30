import type { SelectOption, SortOption } from '@/types';

const envApiBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const API_BASE_URL = (envApiBaseUrl?.trim() || 'https://fakestoreapi.com').replace(
  /\/+$/,
  '',
);

export const API_TIMEOUT_MS = 10_000;

export const STORAGE_KEYS = {
  CART: 'shopsphere_cart',
  WISHLIST: 'shopsphere_wishlist',
  THEME: 'shopsphere_theme',
} as const;

export const DEFAULT_CURRENCY = 'USD';

export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_COST = 6.99;

export const MAX_ITEM_QUANTITY = 99;
export const SEARCH_DEBOUNCE_MS = 300;

export const SORT_OPTIONS: readonly SelectOption<SortOption>[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating-desc' },
  { label: 'Name: A to Z', value: 'title-asc' },
];

export const BREAKPOINTS = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
} as const;

export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id: number | string) => `/products/${encodeURIComponent(String(id))}`,
  CATEGORIES: '/products/categories',
  PRODUCTS_BY_CATEGORY: (category: string) => `/products/category/${encodeURIComponent(category)}`,
} as const;
