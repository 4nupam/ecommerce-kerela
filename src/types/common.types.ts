export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  isNetworkError: boolean;
  isTimeout: boolean;
  isCanceled: boolean;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc';

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}
