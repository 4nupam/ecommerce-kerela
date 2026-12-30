import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '@/store';
import { mockProducts } from '@/test/fixtures';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST } from '@/utils/constants';

describe('useCartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('adds products and increments quantity for duplicate items', () => {
    const product = mockProducts[0]!;
    useCartStore.getState().addToCart(product, 1);
    useCartStore.getState().addToCart(product, 2);

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0]?.quantity).toBe(3);
    expect(state.getCartItemsCount()).toBe(3);
  });

  it('updates quantity and removes item when quantity <= 0', () => {
    const product = mockProducts[0]!;
    useCartStore.getState().addToCart(product, 2);
    useCartStore.getState().updateQuantity(product.id, 5);
    expect(useCartStore.getState().items[0]?.quantity).toBe(5);

    useCartStore.getState().updateQuantity(product.id, 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('removes a product and clears cart', () => {
    useCartStore.getState().addToCart(mockProducts[0]!, 1);
    useCartStore.getState().addToCart(mockProducts[1]!, 1);

    useCartStore.getState().removeFromCart(mockProducts[0]!.id);
    expect(useCartStore.getState().items).toHaveLength(1);

    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(useCartStore.getState().getCartTotal()).toBe(0);
  });

  it('applies shipping below threshold and free shipping above threshold', () => {
    const cheapProduct = mockProducts[0]!; // 54.95 < 75
    useCartStore.getState().addToCart(cheapProduct, 1);
    expect(cheapProduct.price).toBeLessThan(FREE_SHIPPING_THRESHOLD);
    expect(useCartStore.getState().getCartTotal()).toBeCloseTo(
      cheapProduct.price + STANDARD_SHIPPING_COST,
      2,
    );

    const watch = mockProducts[1]!; // 129.00 >= 75
    useCartStore.getState().addToCart(watch, 1);
    expect(useCartStore.getState().getCartTotal()).toBeCloseTo(cheapProduct.price + watch.price, 2);
  });
});
