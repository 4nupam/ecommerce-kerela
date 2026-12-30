import { memo } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CartItemData } from '@/types';
import { MAX_ITEM_QUANTITY } from '@/utils/constants';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

export interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemComponent({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  return (
    <article className="border-border bg-surface flex flex-col gap-4 rounded-xl border p-4 shadow-xs sm:flex-row sm:items-center sm:gap-5">
      <Link
        to={`/products/${product.id}`}
        className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-2 sm:h-28 sm:w-28"
        aria-label={`View ${product.title}`}
      >
        <img
          src={product.image}
          alt={product.title}
          width={96}
          height={96}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-text-muted text-xs font-medium tracking-wide uppercase">
          {formatCategoryLabel(product.category)}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="text-text-primary hover:text-primary line-clamp-2 text-sm font-semibold transition-colors sm:text-base"
        >
          {product.title}
        </Link>
        <p className="text-text-secondary text-xs">{formatCurrency(product.price)} each</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div
            className="border-border-strong bg-surface inline-flex items-center rounded-lg border"
            role="group"
            aria-label={`Quantity for ${product.title}`}
          >
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              aria-label={`Decrease quantity of ${product.title}`}
              className="text-text-secondary hover:bg-surface-muted hover:text-text-primary inline-flex h-8 w-8 items-center justify-center rounded-l-lg transition-colors"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="text-text-primary min-w-9 text-center text-sm font-semibold"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= MAX_ITEM_QUANTITY}
              aria-label={`Increase quantity of ${product.title}`}
              className="text-text-secondary hover:bg-surface-muted hover:text-text-primary inline-flex h-8 w-8 items-center justify-center rounded-r-lg transition-colors disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-text-primary text-base font-bold tracking-tight">
              {formatCurrency(lineTotal)}
            </span>

            <button
              type="button"
              onClick={() => onRemove(product.id)}
              aria-label={`Remove ${product.title} from cart`}
              className="text-text-muted hover:bg-error-bg hover:text-error inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export const CartItem = memo(CartItemComponent);
