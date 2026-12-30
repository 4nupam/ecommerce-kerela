import type { Product } from '@/types';
import { API_ENDPOINTS } from '@/utils/constants';
import { apiClient } from './api';

export interface RequestOptions {
  signal?: AbortSignal;
}

export const productService = {
  /**
   * Fetch all products from the catalog.
   */
  getAll(options?: RequestOptions): Promise<Product[]> {
    return apiClient.get<Product[]>(API_ENDPOINTS.PRODUCTS, {
      signal: options?.signal,
    });
  },

  /**
   * Fetch a single product by ID.
   */
  getById(id: number | string, options?: RequestOptions): Promise<Product> {
    return apiClient.get<Product>(API_ENDPOINTS.PRODUCT_BY_ID(id), {
      signal: options?.signal,
    });
  },

  /**
   * Fetch all products belonging to a specific category.
   */
  getByCategory(category: string, options?: RequestOptions): Promise<Product[]> {
    return apiClient.get<Product[]>(API_ENDPOINTS.PRODUCTS_BY_CATEGORY(category), {
      signal: options?.signal,
    });
  },
};
