import type { Product, ProductCategory } from '@/types';
import { API_ENDPOINTS } from '@/utils/constants';
import { apiClient } from './api';
import { productService, type RequestOptions } from './product.service';

export const categoryService = {
  /**
   * Fetch all available product categories.
   */
  getAll(options?: RequestOptions): Promise<ProductCategory[]> {
    return apiClient.get<ProductCategory[]>(API_ENDPOINTS.CATEGORIES, {
      signal: options?.signal,
    });
  },

  /**
   * Fetch products within a given category (reuses productService endpoint).
   */
  getProductsByCategory(category: string, options?: RequestOptions): Promise<Product[]> {
    return productService.getByCategory(category, options);
  },
};
