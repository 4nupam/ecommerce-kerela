import { useCallback, useMemo, useState } from 'react';
import { PackageSearch, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Button, EmptyState, ErrorMessage } from '@/components/common';
import { Sidebar } from '@/components/layout';
import { ProductFilters, ProductGrid, ProductSearch, ProductSkeleton } from '@/components/products';
import { useCategories, useProducts } from '@/features/products/hooks';
import { filterAndSortProducts } from '@/features/products/utils/filterProducts';
import { useDebounce, useMediaQuery } from '@/hooks';
import { selectIsSidebarOpen, useUiStore } from '@/store';
import type { SortOption } from '@/types';
import { BREAKPOINTS, SEARCH_DEBOUNCE_MS, SORT_OPTIONS } from '@/utils/constants';
import { formatCategoryLabel } from '@/utils/formatCurrency';

const VALID_SORT_VALUES = new Set<string>(SORT_OPTIONS.map((option) => option.value));

function parseSortOption(rawSort: string | null): SortOption {
  if (rawSort && VALID_SORT_VALUES.has(rawSort)) {
    return rawSort as SortOption;
  }
  return 'featured';
}

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDesktop = useMediaQuery(BREAKPOINTS.md);

  const selectedCategory = searchParams.get('category') || 'all';
  const sortBy = parseSortOption(searchParams.get('sort'));
  const [searchInput, setSearchInput] = useState(() => searchParams.get('q') ?? '');
  const debouncedSearch = useDebounce(searchInput, SEARCH_DEBOUNCE_MS);

  const isSidebarOpen = useUiStore(selectIsSidebarOpen);
  const openSidebar = useUiStore((state) => state.openSidebar);
  const closeSidebar = useUiStore((state) => state.closeSidebar);

  const {
    products,
    isLoading: isProductsLoading,
    error: productsError,
    refetch,
  } = useProducts(selectedCategory);
  const { categories, isLoading: isCategoriesLoading } = useCategories();

  const updateParams = useCallback(
    (updates: { category?: string; sort?: SortOption; q?: string }) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);

          if (updates.category !== undefined) {
            if (!updates.category || updates.category === 'all') {
              next.delete('category');
            } else {
              next.set('category', updates.category);
            }
          }

          if (updates.sort !== undefined) {
            if (updates.sort === 'featured') {
              next.delete('sort');
            } else {
              next.set('sort', updates.sort);
            }
          }

          if (updates.q !== undefined) {
            if (!updates.q.trim()) {
              next.delete('q');
            } else {
              next.set('q', updates.q.trim());
            }
          }

          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const handleCategoryChange = useCallback(
    (category: string) => {
      updateParams({ category });
      closeSidebar();
    },
    [updateParams, closeSidebar],
  );

  const handleSortChange = useCallback(
    (nextSort: SortOption) => {
      updateParams({ sort: nextSort });
    },
    [updateParams],
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchInput(value);
      updateParams({ q: value });
    },
    [updateParams],
  );

  const handleResetFilters = useCallback(() => {
    setSearchInput('');
    setSearchParams({}, { replace: true });
    closeSidebar();
  }, [setSearchParams, closeSidebar]);

  const hasActiveFilters =
    selectedCategory !== 'all' || sortBy !== 'featured' || searchInput.trim().length > 0;

  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        search: debouncedSearch,
        category: selectedCategory,
        sortBy,
      }),
    [products, debouncedSearch, selectedCategory, sortBy],
  );

  return (
    <section className="app-container py-8 sm:py-12">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">
            {selectedCategory === 'all' ? 'All Products' : formatCategoryLabel(selectedCategory)}
          </h1>
          <p className="text-text-secondary text-sm">
            {isProductsLoading
              ? 'Loading catalog...'
              : `${visibleProducts.length} ${visibleProducts.length === 1 ? 'product' : 'products'} available`}
          </p>
        </div>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <ProductSearch
            value={searchInput}
            onChange={handleSearchChange}
            className="w-full sm:w-80"
          />
          {!isDesktop && (
            <Button
              variant="outline"
              size="md"
              onClick={openSidebar}
              aria-label="Open filters"
              leftIcon={<SlidersHorizontal className="h-4 w-4" aria-hidden="true" />}
              className="shrink-0"
            >
              Filters
            </Button>
          )}
        </div>
      </header>

      {/* Desktop inline filter bar */}
      <div className="border-border bg-surface mb-8 hidden rounded-xl border p-4 shadow-xs md:block">
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          onCategoryChange={handleCategoryChange}
          onSortChange={handleSortChange}
          onReset={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          isLoadingCategories={isCategoriesLoading}
        />
      </div>

      {/* Mobile filter drawer */}
      <Sidebar
        isOpen={isSidebarOpen && !isDesktop}
        onClose={closeSidebar}
        title="Filters & Sort"
        side="right"
      >
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          onCategoryChange={handleCategoryChange}
          onSortChange={handleSortChange}
          onReset={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
          isLoadingCategories={isCategoriesLoading}
          layout="vertical"
        />
      </Sidebar>

      {isProductsLoading && <ProductSkeleton count={8} />}

      {!isProductsLoading && productsError && (
        <ErrorMessage title="Unable to load products" message={productsError} onRetry={refetch} />
      )}

      {!isProductsLoading && !productsError && visibleProducts.length === 0 && (
        <EmptyState
          icon={<PackageSearch className="h-7 w-7" aria-hidden="true" />}
          title="No matching products found"
          description="Try adjusting your search query, choosing a different category, or clearing your filters."
          action={
            hasActiveFilters ? (
              <Button variant="outline" onClick={handleResetFilters}>
                Clear all filters
              </Button>
            ) : undefined
          }
        />
      )}

      {!isProductsLoading && !productsError && visibleProducts.length > 0 && (
        <ProductGrid products={visibleProducts} prioritizeFirst={4} />
      )}
    </section>
  );
}

export default ProductsPage;
