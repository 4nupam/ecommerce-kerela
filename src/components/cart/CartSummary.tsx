import { Truck } from 'lucide-react';
import { Button } from '@/components/common';
import type { CartTotals } from '@/types';
import { FREE_SHIPPING_THRESHOLD } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatCurrency';

export interface CartSummaryProps {
  totals: CartTotals;
  onCheckout: () => void;
  onClearCart: () => void;
}

export function CartSummary({ totals, onCheckout, onClearCart }: CartSummaryProps) {
  const progressPercent =
    FREE_SHIPPING_THRESHOLD > 0
      ? Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100))
      : 100;

  return (
    <aside
      aria-label="Order summary"
      className="border-border bg-surface sticky top-24 space-y-5 rounded-xl border p-6 shadow-xs"
    >
      <h2 className="text-text-primary text-lg font-semibold">Order Summary</h2>

      <div className="border-border bg-background space-y-2 rounded-lg border p-3.5 text-xs">
        <div className="text-text-secondary flex items-center gap-2">
          <Truck className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
          {totals.freeShippingRemaining > 0 ? (
            <span>
              Add{' '}
              <strong className="text-text-primary">
                {formatCurrency(totals.freeShippingRemaining)}
              </strong>{' '}
              more for free shipping.
            </span>
          ) : (
            <span className="text-success font-medium">
              You unlocked complimentary free shipping!
            </span>
          )}
        </div>
        <div
          className="bg-border h-1.5 w-full overflow-hidden rounded-full"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Free shipping progress"
        >
          <div
            className={
              totals.freeShippingRemaining > 0
                ? 'bg-primary h-full transition-all duration-300'
                : 'bg-success h-full transition-all duration-300'
            }
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-text-secondary">
            Subtotal ({totals.itemsCount} {totals.itemsCount === 1 ? 'item' : 'items'})
          </dt>
          <dd className="text-text-primary font-medium">{formatCurrency(totals.subtotal)}</dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-text-secondary">Shipping</dt>
          <dd
            className={
              totals.shipping === 0 ? 'text-success font-medium' : 'text-text-primary font-medium'
            }
          >
            {totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}
          </dd>
        </div>

        <div className="border-border flex items-center justify-between border-t pt-3">
          <dt className="text-text-primary text-base font-semibold">Total</dt>
          <dd className="text-text-primary text-lg font-bold tracking-tight">
            {formatCurrency(totals.total)}
          </dd>
        </div>
      </dl>

      <div className="space-y-2.5 pt-1">
        <Button size="lg" fullWidth onClick={onCheckout}>
          Proceed to Checkout
        </Button>
        <Button variant="ghost" size="sm" fullWidth onClick={onClearCart}>
          Clear Cart
        </Button>
      </div>

      <p className="text-text-muted text-center text-xs">
        Cart is stored locally in your browser. Demo orders are not charged.
      </p>
    </aside>
  );
}
