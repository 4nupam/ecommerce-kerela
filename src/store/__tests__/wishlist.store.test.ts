import { beforeEach, describe, expect, it } from 'vitest';
import { useWishlistStore } from '@/store';
import { mockProducts } from '@/test/fixtures';

describe('useWishlistStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState({ items: [] });
  });

  it('adds unique items without duplicating existing products', () => {
    const product = mockProducts[0]!;
    useWishlistStore.getState().addToWishlist(product);
    useWishlistStore.getState().addToWishlist(product);

    expect(useWishlistStore.getState().items).toHaveLength(1);
    expect(useWishlistStore.getState().isWishlisted(product.id)).toBe(true);
  });

  it('toggles wishlist membership and returns updated status', () => {
    const product = mockProducts[1]!;

    const added = useWishlistStore.getState().toggleWishlist(product);
    expect(added).toBe(true);
    expect(useWishlistStore.getState().isWishlisted(product.id)).toBe(true);

    const removed = useWishlistStore.getState().toggleWishlist(product);
    expect(removed).toBe(false);
    expect(useWishlistStore.getState().isWishlisted(product.id)).toBe(false);
  });

  it('removes a product and clears all items', () => {
    useWishlistStore.getState().addToWishlist(mockProducts[0]!);
    useWishlistStore.getState().addToWishlist(mockProducts[2]!);

    useWishlistStore.getState().removeFromWishlist(mockProducts[0]!.id);
    expect(useWishlistStore.getState().items).toHaveLength(1);

    useWishlistStore.getState().clearWishlist();
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });
});
