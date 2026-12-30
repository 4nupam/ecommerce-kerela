import { memo, useCallback } from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/common';
import { useCartStore, useWishlistStore } from '@/store';
import type { Product } from '@/types';
import { cn } from '@/utils/cn';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

function ProductCardComponent({ product, priority = false }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );

  const handleAddToCart = useCallback(() => {
    addToCart(product, 1);
    toast.success('Added to cart', {
      description: product.title,
    });
  }, [addToCart, product]);

  const handleToggleWishlist = useCallback(() => {
    const added = toggleWishlist(product);
    if (added) {
      toast.success('Saved to wishlist', {
        description: product.title,
      });
    } else {
      toast.info('Removed from wishlist', {
        description: product.title,
      });
    }
  }, [toggleWishlist, product]);

  return (
    <article className="group border-border bg-surface hover:border-border-strong flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-white">
        <Link
          to={`/products/${product.id}`}
          className="flex h-full w-full items-center justify-center p-6"
          aria-label={`View details for ${product.title}`}
        >
          <img
            src={product.image}
            alt={product.title}
            width={320}
            height={320}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
          className={cn(
            'border-border bg-surface/95 absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-xs transition-colors duration-150',
            isWishlisted
              ? 'text-error hover:bg-error-bg'
              : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary',
          )}
        >
          <Heart className={cn('h-4 w-4', isWishlisted && 'fill-current')} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-text-muted text-xs font-medium tracking-wide uppercase">
          {formatCategoryLabel(product.category)}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="text-text-primary hover:text-primary mt-1.5 line-clamp-2 text-sm font-semibold transition-colors"
        >
          {product.title}
        </Link>

        <div className="mt-2.5 flex items-center gap-1.5 text-xs">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span className="text-text-primary font-medium">{product.rating.rate.toFixed(1)}</span>
          <span className="text-text-muted">({product.rating.count})</span>
        </div>

        <div className="border-border mt-auto flex items-center justify-between gap-3 border-t pt-4">
          <span className="text-text-primary text-lg font-bold tracking-tight">
            {formatCurrency(product.price)}
          </span>

          <Button
            size="sm"
            onClick={handleAddToCart}
            leftIcon={<ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardComponent);
