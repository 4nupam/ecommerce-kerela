import type { Product, SortOption } from '@/types';

export interface FilterProductsParams {
  search?: string;
  category?: string;
  sortBy?: SortOption;
}

/**
 * Filters and sorts products purely without mutating the input array.
 */
export function filterAndSortProducts(
  products: readonly Product[],
  { search = '', category = 'all', sortBy = 'featured' }: FilterProductsParams,
): Product[] {
  const normalizedQuery = search.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      !normalizedCategory ||
      normalizedCategory === 'all' ||
      product.category.toLowerCase() === normalizedCategory;

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  });

  switch (sortBy) {
    case 'price-asc':
      return [...filtered].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...filtered].sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return [...filtered].sort(
        (a, b) => b.rating.rate - a.rating.rate || b.rating.count - a.rating.count,
      );
    case 'title-asc':
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    case 'featured':
    default:
      return filtered;
  }
}
