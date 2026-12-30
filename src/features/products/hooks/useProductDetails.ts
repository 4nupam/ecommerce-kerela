import { useCallback, useEffect, useState } from 'react';
import { isApiError, productService } from '@/services';
import type { Product } from '@/types';

export interface UseProductDetailsResult {
  product: Product | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

interface ProductDetailsState {
  product: Product | null;
  error: string | null;
  resolvedKey: string;
}

/**
 * Fetches details for a single product by ID with abort support.
 */
export function useProductDetails(id: string | number | undefined): UseProductDetailsResult {
  const [reloadTick, setReloadTick] = useState(0);
  const rawId = id !== undefined ? String(id).trim() : '';
  const isValidId = rawId.length > 0 && /^\d+$/.test(rawId) && Number(rawId) > 0;
  const requestKey = isValidId ? `${rawId}:${reloadTick}` : '';

  const [state, setState] = useState<ProductDetailsState>({
    product: null,
    error: null,
    resolvedKey: '',
  });

  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();

    productService
      .getById(rawId, { signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        setState({ product: data, error: null, resolvedKey: requestKey });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (isApiError(err) && err.isCanceled) return;

        const message = isApiError(err)
          ? err.message
          : 'Unable to load product details. Please try again.';
        setState({ product: null, error: message, resolvedKey: requestKey });
      });

    return () => {
      controller.abort();
    };
  }, [isValidId, rawId, requestKey]);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  if (!isValidId) {
    return {
      product: null,
      isLoading: false,
      error: 'Invalid product ID.',
      refetch,
    };
  }

  return {
    product: state.resolvedKey === requestKey ? state.product : null,
    isLoading: state.resolvedKey !== requestKey,
    error: state.resolvedKey === requestKey ? state.error : null,
    refetch,
  };
}
