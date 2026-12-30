import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useProducts } from '@/features/products/hooks';
import { productService } from '@/services';
import { mockProducts } from '@/test/fixtures';

describe('useProducts', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('loads all products successfully', async () => {
    vi.spyOn(productService, 'getAll').mockResolvedValueOnce(mockProducts);

    const { result } = renderHook(() => useProducts());
    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.error).toBeNull();
  });

  it('exposes error message when API fails', async () => {
    vi.spyOn(productService, 'getAll').mockRejectedValueOnce({
      message: 'Network error. Please check your internet connection.',
      isNetworkError: true,
      isTimeout: false,
      isCanceled: false,
    });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBe('Network error. Please check your internet connection.');
  });
});
