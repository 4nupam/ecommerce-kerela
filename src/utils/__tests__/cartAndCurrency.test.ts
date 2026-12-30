import { describe, expect, it } from 'vitest';
import { filterAndSortProducts } from '@/features/products/utils/filterProducts';
import { mockProducts } from '@/test/fixtures';
import { calculateCartTotal } from '@/utils/calculateCartTotal';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

describe('utils', () => {
  it('formats currency and category labels', () => {
    expect(formatCurrency(54.95)).toBe('$54.95');
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCategoryLabel("men's clothing")).toBe("Men's Clothing");
  });

  it('calculates cart totals accurately', () => {
    expect(calculateCartTotal([])).toEqual({
      subtotal: 0,
      shipping: 0,
      total: 0,
      itemsCount: 0,
      freeShippingRemaining: 0,
    });

    const totals = calculateCartTotal([{ product: mockProducts[0]!, quantity: 1 }]);
    expect(totals.subtotal).toBe(54.95);
    expect(totals.shipping).toBe(6.99);
    expect(totals.total).toBe(61.94);
    expect(totals.freeShippingRemaining).toBe(20.05);
  });

  it('filters and sorts products cleanly', () => {
    const byCategory = filterAndSortProducts(mockProducts, { category: 'electronics' });
    expect(byCategory.map((p) => p.id)).toEqual([3]);

    const bySearch = filterAndSortProducts(mockProducts, { search: 'watch' });
    expect(bySearch.map((p) => p.id)).toEqual([2]);

    const byPriceAsc = filterAndSortProducts(mockProducts, { sortBy: 'price-asc' });
    expect(byPriceAsc.map((p) => p.id)).toEqual([1, 3, 2]);

    const byRating = filterAndSortProducts(mockProducts, { sortBy: 'rating-desc' });
    expect(byRating.map((p) => p.id)).toEqual([2, 1, 3]);
  });
});
