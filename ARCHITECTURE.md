# ShopSphere – Architecture

## Overview

ShopSphere follows a **layered, feature-oriented React architecture** designed for strict separation of concerns, scalability, and maintainability.

- UI components remain declarative and free of hardcoded API URLs.
- API communication is centralized in `src/services/`.
- Shared client state lives in focused Zustand stores under `src/store/` with selector-based subscriptions.
- Path aliases (`@/*` -> `src/*`) keep imports concise and refactor-safe.

## Directory Responsibilities

```text
src/
  app/                 # Bootstrap, AppProviders (ErrorBoundary + Toaster), lazy router
  assets/
    images/            # Static bundled images
    icons/             # Custom SVG icons
  components/
    common/            # Button, Input, Loader, ErrorMessage, EmptyState, Modal, ErrorBoundary
    layout/            # MainLayout, Navbar, Footer, native <dialog> Sidebar drawer
    products/          # ProductCard, ProductGrid, ProductFilters, ProductSearch, ProductSkeleton
    cart/              # CartItem, CartSummary
  features/
    home/pages/        # HomePage, NotFoundPage
    products/          # ProductsPage, ProductDetailsPage, hooks, utils (filterAndSortProducts)
    cart/pages/        # CartPage (includes RHF + Zod demo checkout modal)
    wishlist/pages/    # WishlistPage
  hooks/               # useDebounce, useLocalStorage, useMediaQuery
  services/            # api.ts (Axios instance + helpers), product.service.ts, category.service.ts
  store/               # cart.store.ts, wishlist.store.ts, ui.store.ts
  types/               # common.types.ts, product.types.ts
  utils/               # constants.ts, cn.ts, formatCurrency.ts, calculateCartTotal.ts
  styles/              # theme.css (CSS vars + Tailwind v4 @theme), globals.css
  test/                # Vitest setup.ts and shared fixtures.ts
  main.tsx             # React DOM mount point
```

## Design System

- **Tokens:** `src/styles/theme.css` defines all CSS custom properties (`--color-*`, `--font-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--spacing-*`, `--container-*`, `--breakpoint-*`) mapped into Tailwind CSS v4 via `@theme inline`.
- **Global Styles:** `src/styles/globals.css` provides base styles, `:focus-visible` outlines, native `<dialog>` scroll-containment & backdrop styling, and the responsive `.app-container` utility.
- **Accessibility:** Native `<dialog>` powers `Modal` and `Sidebar` with `showModal()`, `closedby="any"` (+ Safari pointer-bounds fallback), Esc dismissal, focus return, and semantic ARIA labels.

## Routing & Code Splitting

- `src/app/router.tsx` uses `createBrowserRouter` with `MainLayout` wrapping `/`, `/products`, `/products/:id`, `/cart`, `/wishlist`, and `/*`.
- All route pages are loaded via `React.lazy` and wrapped in `<Suspense fallback={<Loader />} />`, producing separate chunks per route (keeping heavy form/validation libraries like React Hook Form and Zod inside the `CartPage` chunk).

## State Management (Zustand)

- **`cart.store.ts`:** Persisted under `shopsphere_cart`. Actions: `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`, `getCartTotal`, `getCartItemsCount`. Delegates math to `calculateCartTotal`.
- **`wishlist.store.ts`:** Persisted under `shopsphere_wishlist`. Actions: `addToWishlist`, `removeFromWishlist`, `toggleWishlist`, `isWishlisted`, `clearWishlist`.
- **`ui.store.ts`:** Non-persisted transient UI state for `isSidebarOpen` (mobile filter drawer) and `isMobileMenuOpen` (navbar drawer).
- Components read narrow slices/selectors (e.g., `useCartStore(selectCartItemsCount)`, per-card `isWishlisted` boolean) to avoid unnecessary re-renders.

## Data Fetching & Custom Hooks

- `useProducts(category?)`, `useProductDetails(id)`, and `useCategories()` manage loading/error states, abort stale requests on unmount or dependency changes using `AbortController`, and track `resolvedKey` to prevent synchronous `setState` inside effects.
- `useDebounce`, `useLocalStorage`, and `useMediaQuery` provide reusable, SSR-safe client utilities with proper listener/timer cleanup.

## Performance Practices

- Route-level code splitting via `React.lazy` + `Suspense`.
- `React.memo` on `ProductCard` and `CartItem`.
- `useMemo` for derived product filtering/sorting, featured products, and cart totals.
- `useCallback` for handlers passed to memoized children or URL/drawer callbacks.
- Debounced product search (`300ms`).
- Explicit image dimensions (`width`/`height`), `object-contain` framing, `loading="lazy"` for offscreen cards, and `loading="eager"` for hero/above-the-fold items.
- Cached `Intl.NumberFormat` instances in `formatCurrency`.
