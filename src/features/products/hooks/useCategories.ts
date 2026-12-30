import { useCallback, useEffect, useState } from 'react';
import { categoryService, isApiError } from '@/services';
import type { ProductCategory } from '@/types';

export interface UseCategoriesResult {
  categories: ProductCategory[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

interface CategoriesState {
  categories: ProductCategory[];
  error: string | null;
  resolvedTick: number;
}

/**
 * Fetches available product categories from the API.
 */
export function useCategories(): UseCategoriesResult {
  const [reloadTick, setReloadTick] = useState(0);
  const [state, setState] = useState<CategoriesState>({
    categories: [],
    error: null,
    resolvedTick: -1,
  });

  useEffect(() => {
    const controller = new AbortController();

    categoryService
      .getAll({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        setState({ categories: data, error: null, resolvedTick: reloadTick });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (isApiError(err) && err.isCanceled) return;

        const message = isApiError(err)
          ? err.message
          : 'Unable to load categories. Please try again.';
        setState({ categories: [], error: message, resolvedTick: reloadTick });
      });

    return () => {
      controller.abort();
    };
  }, [reloadTick]);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  return {
    categories: state.categories,
    isLoading: state.resolvedTick !== reloadTick,
    error: state.resolvedTick === reloadTick ? state.error : null,
    refetch,
  };
}
