import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Button, ErrorMessage, Loader } from '@/components/common';
import { useProductDetails } from '@/features/products/hooks';
import { useCartStore, useWishlistStore } from '@/store';
import { cn } from '@/utils/cn';
import { FREE_SHIPPING_THRESHOLD, MAX_ITEM_QUANTITY } from '@/utils/constants';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { product, isLoading, error, refetch } = useProductDetails(id);
  const [quantity, setQuantity] = useState(1);

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) =>
    product ? state.items.some((item) => item.id === product.id) : false,
  );

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => Math.min(MAX_ITEM_QUANTITY, prev + 1));

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    toast.success(`Added ${quantity} to cart`, {
      description: product.title,
    });
  };

  const handleToggleWishlist = () => {
    if (!product) return;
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
  };

  if (isLoading) {
    return (
      <section className="app-container py-16">
        <Loader size="lg" label="Loading product details..." />
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="app-container py-12">
        <Link
          to="/products"
          className="text-text-secondary hover:text-primary mb-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to products
        </Link>

        <ErrorMessage
          title="Product not available"
          message={error ?? 'We could not find the requested product.'}
          onRetry={refetch}
        />
      </section>
    );
  }

  return (
    <section className="app-container py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="text-text-secondary flex flex-wrap items-center gap-2 text-sm">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/products" className="hover:text-primary transition-colors">
              Products
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:text-primary transition-colors"
            >
              {formatCategoryLabel(product.category)}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-text-primary line-clamp-1 max-w-xs font-medium">{product.title}</li>
        </ol>
      </nav>

      <div className="border-border bg-surface grid gap-8 rounded-2xl border p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex items-center justify-center rounded-xl bg-white p-8 lg:col-span-6">
          <img
            src={product.image}
            alt={product.title}
            width={480}
            height={480}
            loading="eager"
            className="max-h-[420px] w-full object-contain"
          />
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="bg-primary/10 text-primary hover:bg-primary/15 inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase transition-colors"
            >
              {formatCategoryLabel(product.category)}
            </Link>

            <div className="flex items-center gap-1.5 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="text-text-primary font-semibold">
                {product.rating.rate.toFixed(1)}
              </span>
              <span className="text-text-muted">({product.rating.count} reviews)</span>
            </div>
          </div>

          <h1 className="text-text-primary mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            {product.title}
          </h1>

          <p className="text-text-primary mt-4 text-3xl font-bold tracking-tight">
            {formatCurrency(product.price)}
          </p>

          <p className="text-text-secondary mt-5 text-sm leading-relaxed sm:text-base">
            {product.description}
          </p>

          <div className="border-border mt-8 space-y-5 border-t pt-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-text-primary text-sm font-medium">Quantity</span>
              <div
                className="border-border-strong bg-surface inline-flex items-center rounded-lg border"
                role="group"
                aria-label="Select quantity"
              >
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="text-text-secondary hover:bg-surface-muted hover:text-text-primary inline-flex h-10 w-10 items-center justify-center rounded-l-lg transition-colors disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="text-text-primary min-w-12 text-center text-sm font-semibold"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  disabled={quantity >= MAX_ITEM_QUANTITY}
                  aria-label="Increase quantity"
                  className="text-text-secondary hover:bg-surface-muted hover:text-text-primary inline-flex h-10 w-10 items-center justify-center rounded-r-lg transition-colors disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <span className="text-success inline-flex items-center gap-1 text-xs font-medium">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                In stock &amp; ready to ship
              </span>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                leftIcon={<ShoppingCart className="h-4 w-4" aria-hidden="true" />}
              >
                Add to Cart &middot; {formatCurrency(product.price * quantity)}
              </Button>

              <Button
                variant={isWishlisted ? 'secondary' : 'outline'}
                size="lg"
                onClick={handleToggleWishlist}
                aria-pressed={isWishlisted}
                leftIcon={
                  <Heart
                    className={cn('h-4 w-4', isWishlisted && 'fill-current')}
                    aria-hidden="true"
                  />
                }
                className="sm:w-auto sm:shrink-0"
              >
                {isWishlisted ? 'Wishlisted' : 'Save'}
              </Button>
            </div>
          </div>

          <div className="border-border mt-8 grid gap-3 border-t pt-6 text-xs sm:grid-cols-3">
            <div className="text-text-secondary flex items-center gap-2">
              <Truck className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Free over {formatCurrency(FREE_SHIPPING_THRESHOLD)}</span>
            </div>
            <div className="text-text-secondary flex items-center gap-2">
              <RefreshCw className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
              <span>30-day returns</span>
            </div>
            <div className="text-text-secondary flex items-center gap-2">
              <ShieldCheck className="text-primary h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Secure demo checkout</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
