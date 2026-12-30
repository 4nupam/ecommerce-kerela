import { useEffect, useState } from 'react';
import { SEARCH_DEBOUNCE_MS } from '@/utils/constants';

/**
 * Delays updating a value until the caller stops changing it for `delayMs`.
 */
export function useDebounce<T>(value: T, delayMs: number = SEARCH_DEBOUNCE_MS): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [value, delayMs]);

  return debouncedValue;
}
