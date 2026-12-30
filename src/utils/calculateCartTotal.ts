import type { CartItemData, CartTotals } from '@/types';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST } from './constants';

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Pure calculation for shopping cart subtotal, shipping, total, and item count.
 */
export function calculateCartTotal(items: readonly CartItemData[]): CartTotals {
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const subtotal = roundCurrency(rawSubtotal);

  const qualifiesForFreeShipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_COST;
  const total = roundCurrency(subtotal + shipping);
  const freeShippingRemaining = qualifiesForFreeShipping
    ? 0
    : roundCurrency(FREE_SHIPPING_THRESHOLD - subtotal);

  return {
    subtotal,
    shipping,
    total,
    itemsCount,
    freeShippingRemaining,
  };
}
