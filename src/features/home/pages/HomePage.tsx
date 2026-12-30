import { useMemo } from 'react';
import { ArrowRight, RefreshCw, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ErrorMessage } from '@/components/common';
import { ProductGrid, ProductSkeleton } from '@/components/products';
import { useCategories, useProducts } from '@/features/products/hooks';
import { FREE_SHIPPING_THRESHOLD } from '@/utils/constants';
import { formatCategoryLabel, formatCurrency } from '@/utils/formatCurrency';

const highlights = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: `Complimentary delivery on orders over ${formatCurrency(FREE_SHIPPING_THRESHOLD)}.`,
  },
  {
    icon: ShieldCheck,
    title: 'Quality Guaranteed',
    description: 'Carefully curated catalog with transparent customer ratings.',
  },
  {
    icon: RefreshCw,
    title: 'Hassle-Free Returns',
    description: 'Simple 30-day return policy on every eligible order.',
  },
];

function HomePage() {
  const { products, isLoading: isProductsLoading, error: productsError, refetch } = useProducts();
  const { categories, isLoading: isCategoriesLoading } = useCategories();

  const featuredProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.rating.rate - a.rating.rate || b.rating.count - a.rating.count)
        .slice(0, 4),
    [products],
  );

  return (
    <div className="space-y-16 pb-16 sm:space-y-20 sm:pb-24">
      {/* Hero Section */}
      <section className="border-border bg-surface border-b">
        <div className="app-container py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="border-border bg-background text-text-secondary inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium">
                <Sparkles className="text-primary h-3.5 w-3.5" aria-hidden="true" />
                <span>Curated seasonal essentials</span>
              </div>

              <h1 className="text-text-primary text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Modern essentials built for everyday living.
              </h1>

              <p className="text-text-secondary max-w-xl text-base leading-relaxed sm:text-lg">
                Discover clothing, jewelry, and electronics with clean pricing, honest ratings, and
                instant cart &amp; wishlist persistence right in your browser.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/products"
                  className="bg-primary hover:bg-primary-hover inline-flex h-12 items-center gap-2 rounded-lg px-6 text-sm font-semibold text-white shadow-xs transition-colors"
                >
                  Shop Collection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/products?sort=rating-desc"
                  className="border-border-strong bg-surface text-text-primary hover:bg-surface-muted inline-flex h-12 items-center rounded-lg border px-6 text-sm font-semibold shadow-xs transition-colors"
                >
                  Top Rated
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border-border bg-background grid gap-4 rounded-2xl border p-6 sm:grid-cols-2 lg:grid-cols-1">
                {highlights.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="border-border bg-surface flex items-start gap-4 rounded-xl border p-4"
                  >
                    <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-0.5">
                      <h2 className="text-text-primary text-sm font-semibold">{title}</h2>
                      <p className="text-text-secondary text-xs leading-relaxed">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="app-container space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-text-primary text-2xl font-bold tracking-tight">
              Shop by Category
            </h2>
            <p className="text-text-secondary text-sm">
              Browse collections tailored to your needs.
            </p>
          </div>
          <Link
            to="/products"
            className="text-primary hover:text-primary-hover inline-flex items-center gap-1 text-sm font-medium transition-colors"
          >
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {isCategoriesLoading && categories.length === 0
            ? Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-surface-muted h-24 animate-pulse rounded-xl"
                  aria-hidden="true"
                />
              ))
            : categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="group border-border bg-surface hover:border-primary/40 flex items-center justify-between rounded-xl border p-5 shadow-xs transition-all duration-150 hover:shadow-sm"
                >
                  <div className="space-y-1">
                    <h3 className="text-text-primary group-hover:text-primary text-base font-semibold transition-colors">
                      {formatCategoryLabel(category)}
                    </h3>
                    <p className="text-text-muted text-xs">Explore collection</p>
                  </div>
                  <ArrowRight
                    className="text-text-muted group-hover:text-primary h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="app-container space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-text-primary text-2xl font-bold tracking-tight">
              Featured Products
            </h2>
            <p className="text-text-secondary text-sm">
              Highest-rated picks from our live catalog.
            </p>
          </div>
          <Link
            to="/products?sort=rating-desc"
            className="text-primary hover:text-primary-hover inline-flex items-center gap-1 text-sm font-medium transition-colors"
          >
            See all top rated
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {isProductsLoading && <ProductSkeleton count={4} />}
        {!isProductsLoading && productsError && (
          <ErrorMessage
            title="Could not load featured products"
            message={productsError}
            onRetry={refetch}
          />
        )}
        {!isProductsLoading && !productsError && featuredProducts.length > 0 && (
          <ProductGrid products={featuredProducts} prioritizeFirst={4} />
        )}
      </section>

      {/* Promotional Section */}
      <section className="app-container">
        <div className="bg-secondary flex flex-col items-start justify-between gap-6 rounded-2xl px-6 py-10 text-white sm:px-10 sm:py-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
              Free Delivery Perk
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Complimentary shipping on orders over {formatCurrency(FREE_SHIPPING_THRESHOLD)}
            </h2>
            <p className="text-sm text-slate-300">
              Add your favorite items to your cart and track your free shipping progress live during
              shopping.
            </p>
          </div>
          <Link
            to="/products"
            className="text-secondary inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold transition-colors hover:bg-slate-100"
          >
            Explore Catalog
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
