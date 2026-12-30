import { Heart, ShoppingCart, Star, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Button, EmptyState } from '@/components/common';
import { selectWishlistItems, useCartStore, useWishlistStore } from '@/store';
import type { Product } from '@/types';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

function WishlistPage() {
  const items = useWishlistStore(selectWishlistItems);
  const removeFromWishlist = useWishlistStore((state) => state.removeFromWishlist);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    toast.success('Added to cart', {
      description: product.title,
    });
  };

  const handleRemove = (product: Product) => {
    removeFromWishlist(product.id);
    toast.info('Removed from wishlist', {
      description: product.title,
    });
  };

  const handleClearWishlist = () => {
    clearWishlist();
    toast.info('Wishlist cleared');
  };

  if (items.length === 0) {
    return (
      <section className="app-container py-10 sm:py-16">
        <header className="mb-8 space-y-1">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">Wishlist</h1>
        </header>

        <EmptyState
          icon={<Heart className="h-7 w-7" aria-hidden="true" />}
          title="Your wishlist is empty"
          description="Save products you love so you can revisit them or add them to your cart anytime."
          action={
            <Link
              to="/products"
              className="bg-primary hover:bg-primary-hover inline-flex h-10 items-center rounded-lg px-5 text-sm font-medium text-white shadow-xs transition-colors"
            >
              Explore Products
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="app-container py-8 sm:py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">Wishlist</h1>
          <p className="text-text-secondary text-sm">
            {items.length} saved {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <Button variant="ghost" size="sm" onClick={handleClearWishlist}>
          Clear Wishlist
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product) => (
          <article
            key={product.id}
            className="border-border bg-surface flex h-full flex-col overflow-hidden rounded-xl border shadow-xs transition-shadow hover:shadow-md"
          >
            <Link
              to={`/products/${product.id}`}
              className="flex aspect-square items-center justify-center bg-white p-6"
              aria-label={`View ${product.title}`}
            >
              <img
                src={product.image}
                alt={product.title}
                width={320}
                height={320}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>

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
                <span className="text-text-primary font-medium">
                  {product.rating.rate.toFixed(1)}
                </span>
                <span className="text-text-muted">({product.rating.count})</span>
              </div>

              <p className="text-text-primary mt-3 text-lg font-bold tracking-tight">
                {formatCurrency(product.price)}
              </p>

              <div className="border-border mt-auto flex items-center gap-2 border-t pt-4">
                <Button
                  size="sm"
                  fullWidth
                  onClick={() => handleAddToCart(product)}
                  leftIcon={<ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleRemove(product)}
                  aria-label={`Remove ${product.title} from wishlist`}
                  className="hover:border-error/30 hover:bg-error-bg hover:text-error h-8 w-8 shrink-0"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WishlistPage;
