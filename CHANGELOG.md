# Changelog

All notable changes to ShopSphere will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-12-30

### Added

- **Task 15 – Documentation and Deployment:**
  - Finalized `README.md`, `ARCHITECTURE.md`, `API_DOCUMENTATION.md`, `PROJECT_TASKS.md`, and `CHANGELOG.md` with environment variable and Vercel/Netlify SPA deployment instructions.
- **Task 14 – Testing and Quality Assurance:**
  - Added 8 Vitest + React Testing Library test suites (21 tests) covering services, Zustand stores, custom hooks, pure utilities, `ProductCard`, and route navigation, with shared fixtures in `src/test/fixtures.ts`.
- **Tasks 12 & 13 – Responsive & Performance Optimization:**
  - Converted all route pages in `src/app/router.tsx` to `React.lazy` + `Suspense` code splitting.
  - Refined responsive filter controls (`w-full sm:w-auto sm:min-w-[180px]`), mobile drawer integration, memoized product/cart cards, and narrow Zustand selectors.
- **Tasks 10 & 11 – Shopping Cart & Wishlist:**
  - Built `CartItem`, `CartSummary` (with free-shipping progress bar), `CartPage` (with React Hook Form + Zod demo checkout modal), and `WishlistPage`.
- **Tasks 8 & 9 – Product Listing & Product Details:**
  - Built `ProductCard`, `ProductGrid`, `ProductSkeleton`, `ProductSearch`, `ProductFilters`, `filterAndSortProducts`, `HomePage`, `ProductsPage` (URL-synced filters, debounced search, mobile filter drawer), and `ProductDetailsPage`.
- **Task 7 – Zustand:**
  - Implemented `cart.store.ts` and `wishlist.store.ts` with `persist` middleware (`localStorage`) plus non-persisted `ui.store.ts`, wired into `MainLayout` navbar/drawer badges.
- **Task 6 – Custom Hooks:**
  - Implemented `useDebounce`, `useLocalStorage`, `useMediaQuery`, `useProducts`, `useProductDetails`, and `useCategories` with `AbortController` cancellation.
- **Task 5 – API Integration:**
  - Defined TypeScript domain types (`src/types/`), constants, currency/category formatters, cart total calculator, centralized Axios client (`src/services/api.ts`) with error normalization, and `product.service.ts` / `category.service.ts`.
- **Task 4 – Routing and Layout:**
  - Added `ErrorBoundary`, `AppProviders`, `Navbar`, native `<dialog>` `Sidebar` drawer, `Footer`, `MainLayout`, React Router configuration, and route pages.
- **Task 3 – Design System:**
  - Defined centralized CSS variables and Tailwind v4 `@theme inline` tokens in `src/styles/theme.css`, global styles in `src/styles/globals.css`, `cn.ts`, and reusable common UI components (`Button`, `Input`, `Loader`, `ErrorMessage`, `EmptyState`, `Modal`).
- **Task 2 – Folder Architecture:**
  - Established full production folder hierarchy, `@/*` path aliases, moved entry files, and initialized documentation.
- **Task 1 – Project Initialization:**
  - Initialized Vite 8 + React 19 + TypeScript 6 + Tailwind CSS v4 + ESLint 10 + Prettier + Vitest 5 project and standalone Git repository.
