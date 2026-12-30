import { useCallback, useEffect, useState } from 'react';
import { isApiError, productService } from '@/services';
import type { Product } from '@/types';

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

interface ProductsState {
  products: Product[];
  error: string | null;
  resolvedKey: string;
}

/**
 * Fetches all products, or products filtered by category when specified.
 */
export function useProducts(category?: string): UseProductsResult {
  const [reloadTick, setReloadTick] = useState(0);
  const normalizedCategory = category && category !== 'all' ? category : undefined;
  const requestKey = `${normalizedCategory ?? 'all'}:${reloadTick}`;

  const [state, setState] = useState<ProductsState>({
    products: [],
    error: null,
    resolvedKey: '',
  });

  useEffect(() => {
    const controller = new AbortController();

    const request = normalizedCategory
      ? productService.getByCategory(normalizedCategory, { signal: controller.signal })
      : productService.getAll({ signal: controller.signal });

    request
      .then((data) => {
        if (controller.signal.aborted) return;
        setState({ products: data, error: null, resolvedKey: requestKey });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (isApiError(err) && err.isCanceled) return;

        const message = isApiError(err)
          ? err.message
          : 'Unable to load products. Please try again.';
        setState({ products: [], error: message, resolvedKey: requestKey });
      });

    return () => {
      controller.abort();
    };
  }, [normalizedCategory, requestKey]);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  return {
    products: state.products,
    isLoading: state.resolvedKey !== requestKey,
    error: state.resolvedKey === requestKey ? state.error : null,
    refetch,
  };
}
