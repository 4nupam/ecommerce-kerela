# ShopSphere – Project Tasks

Status legend:

- `[ ]` Not Started
- `[~]` In Progress
- `[x]` Completed
- `[!]` Blocked

---

## Task 1: Project Initialization

- **Status:** `[x] Completed`
- **Objective:** Initialize Vite + React + TypeScript, install core and tooling dependencies, configure Tailwind CSS, ESLint, Prettier, Vitest, and verify the application builds and starts cleanly.
- **Files created:**
  - `package.json`
  - `package-lock.json`
  - `tsconfig.json`
  - `tsconfig.app.json`
  - `tsconfig.node.json`
  - `vite.config.ts`
  - `eslint.config.js`
  - `.prettierrc`
  - `.prettierignore`
  - `.gitignore`
  - `.env.example`
  - `index.html`
  - `src/index.css`
  - `src/vite-env.d.ts`
  - `src/main.tsx`
  - `src/App.tsx`
  - `src/test/setup.ts`
  - `PROJECT_TASKS.md`
- **Files modified:** None (greenfield initialization)
- **Implementation details:**
  - Initialized a standalone Git repository inside `kerPro/` on branch `main`.
  - Configured Vite `^8.4.6` with React `^19.3.1`, TypeScript `^6.0.3` (strict mode + `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`), and Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite` `^4.3.5`).
  - Installed runtime packages: `react-router-dom` `^7.18.8`, `zustand` `^5.1.1`, `axios` `^1.23.0`, `react-hook-form` `^7.94.0`, `@hookform/resolvers` `^7.1.0`, `zod` `^4.6.7`, `lucide-react` `^1.97.0`, `sonner` `^2.0.8`.
  - Configured ESLint `^10.17.0` flat config (`eslint.config.js`) with `typescript-eslint`, `eslint-plugin-react-hooks` (`flat.recommended`), `eslint-plugin-react-refresh` (`vite`), `@typescript-eslint/no-explicit-any: error`, and `eslint-config-prettier`.
  - Configured Prettier `^3.10.3` with `prettier-plugin-tailwindcss` `^0.8.1`.
  - Configured Vitest `^5.1.2` with `jsdom` environment and `@testing-library/jest-dom/vitest` setup (`src/test/setup.ts`).
  - Added `.env.example` with `VITE_API_BASE_URL=https://fakestoreapi.com` and `.gitignore`.
  - Added a minimal `src/main.tsx` (with Sonner `<Toaster />`) and `src/App.tsx` starter screen to verify startup before Task 2's folder restructure.
- **Testing performed:**
  - `npm run typecheck` — passed with 0 errors.
  - `npm run lint` — passed with 0 errors and 0 warnings.
  - `npm run format:check` — passed on all project files.
  - `npm run build` — passed in 97 ms (`dist/assets/index-*.js` 253.15 kB / 77.93 kB gzip, CSS 8.55 kB / 2.49 kB gzip).
  - Dev server smoke test (`npx vite --port 5179`) — ready in 138 ms, served HTTP 200 containing `<title>ShopSphere – Modern E-commerce</title>`, then stopped cleanly.
  - `npx vitest run --passWithNoTests` — runner initialized cleanly with exit code 0.
- **Issues encountered:**
  - The first combined `npm install` command stalled without output for over 2 minutes.
- **Resolution:**
  - Cancelled the stalled process and split installation into runtime and dev dependency commands with `--no-audit --no-fund`; both succeeded cleanly (43 runtime packages + 243 dev packages).

---

## Task 2: Folder Architecture

- **Status:** `[x] Completed`
- **Objective:** Create the complete production folder structure, configure path aliases, create initial documentation files, and explain each major folder's responsibility.
- **Files created:**
  - `src/app/App.tsx` (moved from `src/App.tsx`)
  - `src/styles/globals.css` (moved from `src/index.css`)
  - `src/styles/theme.css`
  - `README.md`
  - `ARCHITECTURE.md`
  - `API_DOCUMENTATION.md`
  - `CHANGELOG.md`
  - `.gitkeep` markers across empty architecture directories (`assets`, `components`, `features`, `hooks`, `services`, `store`, `types`, `utils`)
- **Files modified:**
  - `tsconfig.app.json` (added `@/*` -> `./src/*` path alias without deprecated `baseUrl`)
  - `vite.config.ts` (added `@` resolve alias via ESM `fileURLToPath`)
  - `src/main.tsx` (updated imports to use `@/app/App` and `@/styles/globals.css`)
  - `PROJECT_TASKS.md`
- **Files removed:**
  - `src/App.tsx` (replaced by `src/app/App.tsx`)
  - `src/index.css` (replaced by `src/styles/globals.css`)
- **Implementation details:**
  - Scaffolded the layered, feature-oriented folder architecture: `app`, `assets/{images,icons}`, `components/{common,layout,products,cart}`, `features/{home/pages,products/{pages,components,hooks,types,utils},cart/{pages,components},wishlist/pages}`, `hooks`, `services`, `store`, `types`, `utils`, `styles`, and `test`.
  - Kept empty folders tracked with `.gitkeep` rather than creating unused stub modules that trigger lint noise.
  - Added initial project documentation (`README.md`, `ARCHITECTURE.md`, `API_DOCUMENTATION.md`, `CHANGELOG.md`).
  - Wired `src/styles/theme.css` import inside `src/styles/globals.css` ready for Task 3 design tokens.
- **Testing performed:**
  - `npm run typecheck` — passed with 0 errors.
  - `npm run lint` — passed with 0 errors and 0 warnings.
  - `npm run format` + `npm run format:check` — passed on all files.
  - `npm run build` — passed in 99 ms (`dist/assets/index-*.js` 253.16 kB / 77.92 kB gzip, CSS 8.57 kB / 2.49 kB gzip), confirming `@/*` alias resolution works in both TypeScript and Vite.
- **Issues encountered:**
  - Minor Prettier markdown table column alignment warnings in `API_DOCUMENTATION.md` and `README.md`.
- **Resolution:**
  - Formatted markdown files with Prettier (`npm run format`) and re-verified with `npm run format:check`.

## Task 3: Design System

- **Status:** `[x] Completed`
- **Objective:** Define CSS variables, configure Tailwind theme, create global styles, and build reusable common UI components.
- **Files created:**
  - `src/utils/cn.ts`
  - `src/components/common/Button.tsx`
  - `src/components/common/Input.tsx`
  - `src/components/common/Loader.tsx`
  - `src/components/common/ErrorMessage.tsx`
  - `src/components/common/EmptyState.tsx`
  - `src/components/common/Modal.tsx`
  - `src/components/common/index.ts`
- **Files modified:**
  - `src/styles/theme.css` (added all required color variables, typography, font sizes, border radii, shadows, spacing, container widths, breakpoints, and Tailwind v4 `@theme inline` mappings)
  - `src/styles/globals.css` (base resets, focus-visible styles, native `<dialog>` scroll-containment & backdrop styling, `.app-container` utility)
  - `src/app/App.tsx` (interactive design system preview demonstrating all common primitives)
  - `ARCHITECTURE.md`
  - `CHANGELOG.md`
  - `PROJECT_TASKS.md`
- **Files removed:**
  - `src/components/common/.gitkeep` (replaced by actual components)
- **Implementation details:**
  - Defined all required CSS variables (`--color-primary`, `--color-primary-hover`, `--color-secondary`, `--color-background`, `--color-surface`, `--color-text-primary`, `--color-text-secondary`, `--color-border`, `--color-success`, `--color-warning`, `--color-error`) plus supporting muted/background tokens with accessible contrast ratios (primary `#1d4ed8` at 6.7:1, secondary text `#475569` at 7.6:1 on white).
  - Mapped CSS variables into Tailwind CSS v4 via `@theme inline` so semantic utility classes work natively.
  - Built six accessible, strict-TypeScript UI primitives: `Button` (variants, sizes, `isLoading`, icon slots, React 19 `ref`), `Input` (`useId()` label/error/helper bindings, `aria-invalid`, `aria-describedby`, React 19 `ref`), `Loader` (`role="status"`, `aria-live="polite"`, fullscreen option), `ErrorMessage` (`role="alert"`, compact/full modes, retry action), `EmptyState`, and `Modal` (native `<dialog>` with `showModal()`, `closedby="any"` + pointer fallback for Safari, `overscroll-behavior: contain`, `aria-labelledby`, visible close button, `returnValue` reset).
  - Consulted `modern-web-guidance` for native `<dialog>`, light-dismiss, and scroll-containment best practices.
- **Testing performed:**
  - `npm run typecheck` — passed with 0 errors.
  - `npm run lint` — passed with 0 errors and 0 warnings.
  - `npm run format:check` — passed on all files.
  - `npm run build` — passed in 214 ms (`dist/assets/index-*.js` 267.80 kB / 82.71 kB gzip, CSS 20.72 kB / 5.03 kB gzip).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 4: Routing and Layout

- **Status:** `[x] Completed`
- **Objective:** Configure React Router, build Navbar, Footer, Sidebar, and MainLayout with responsive navigation, and add placeholder pages.
- **Files created:**
  - `src/components/common/ErrorBoundary.tsx`
  - `src/components/layout/Navbar.tsx`
  - `src/components/layout/Sidebar.tsx`
  - `src/components/layout/Footer.tsx`
  - `src/components/layout/MainLayout.tsx`
  - `src/components/layout/index.ts`
  - `src/app/providers.tsx`
  - `src/app/router.tsx`
  - `src/features/home/pages/HomePage.tsx`
  - `src/features/home/pages/NotFoundPage.tsx`
  - `src/features/products/pages/ProductsPage.tsx`
  - `src/features/products/pages/ProductDetailsPage.tsx`
  - `src/features/cart/pages/CartPage.tsx`
  - `src/features/wishlist/pages/WishlistPage.tsx`
- **Files modified:**
  - `src/components/common/index.ts` (exported `ErrorBoundary`)
  - `src/app/App.tsx` (wired `AppProviders` + `RouterProvider`)
  - `src/main.tsx` (moved `<Toaster />` into `AppProviders`)
  - `ARCHITECTURE.md`
  - `CHANGELOG.md`
  - `PROJECT_TASKS.md`
- **Files removed:**
  - `.gitkeep` markers from `components/layout`, `features/home/pages`, `features/products/pages`, `features/cart/pages`, and `features/wishlist/pages`
- **Implementation details:**
  - Built `ErrorBoundary` wrapping the application in `AppProviders` alongside Sonner `<Toaster />`.
  - Implemented `Navbar` with sticky translucent header, active `NavLink` indicators, wishlist/cart badge slots, and accessible mobile menu trigger (`aria-controls`, `aria-expanded`).
  - Implemented `Sidebar` as a native modal `<dialog>` slide-over drawer (`showModal()`, `closedby="any"` with pointer-bounds fallback for Safari, visible close button, Esc dismissal).
  - Implemented `Footer` and `MainLayout` (with skip-to-content link, semantic landmarks, `<Outlet />`, and `<ScrollRestoration />`).
  - Configured `createBrowserRouter` in `src/app/router.tsx` for `/`, `/products`, `/products/:id`, `/cart`, `/wishlist`, and `/*`.
  - Avoided calling `setState` inside `useEffect` on route changes; mobile nav links close the drawer directly via `onClick`.
- **Testing performed:**
  - `npm run typecheck` — passed with 0 errors.
  - `npm run lint` — passed with 0 errors and 0 warnings.
  - `npm run format:check` — passed on all files.
  - `npm run build` — passed in 164 ms (`dist/assets/index-*.js` 369.00 kB / 115.09 kB gzip, CSS 23.68 kB / 5.62 kB gzip).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 5: API Integration

- **Status:** `[x] Completed`
- **Objective:** Create centralized Axios client (`api.ts`), product and category services, API response types, and integration tests.
- **Files created:**
  - `src/types/common.types.ts`
  - `src/types/product.types.ts`
  - `src/types/index.ts`
  - `src/utils/constants.ts`
  - `src/utils/formatCurrency.ts`
  - `src/utils/calculateCartTotal.ts`
  - `src/services/api.ts`
  - `src/services/product.service.ts`
  - `src/services/category.service.ts`
  - `src/services/index.ts`
  - `src/services/__tests__/product.service.test.ts`
- **Files modified:** `API_DOCUMENTATION.md`, `PROJECT_TASKS.md`
- **Implementation details:** Configured Axios instance with `VITE_API_BASE_URL` fallback, timeout (`10s`), request/response interceptors, typed `ApiError` normalization (`isApiError`, `normalizeApiError`), and generic `get`/`post`/`put`/`patch`/`delete` methods supporting `AbortSignal`. Implemented `productService` and `categoryService` without duplicating category endpoint logic.
- **Testing performed:** `product.service.test.ts` (5 tests passing) verifying `getAll`, `getById` with `AbortSignal`, URL-encoded `getByCategory`, `categoryService.getAll`, and delegation.
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 6: Custom Hooks

- **Status:** `[x] Completed`
- **Objective:** Implement `useProducts`, `useProductDetails`, `useCategories`, `useDebounce`, `useLocalStorage`, and `useMediaQuery` with tests.
- **Files created:**
  - `src/hooks/useDebounce.ts`
  - `src/hooks/useLocalStorage.ts`
  - `src/hooks/useMediaQuery.ts`
  - `src/hooks/index.ts`
  - `src/features/products/hooks/useProducts.ts`
  - `src/features/products/hooks/useProductDetails.ts`
  - `src/features/products/hooks/useCategories.ts`
  - `src/features/products/hooks/index.ts`
  - `src/hooks/__tests__/useDebounce.test.ts`
  - `src/features/products/hooks/__tests__/useProducts.test.ts`
- **Files modified:** `PROJECT_TASKS.md`
- **Implementation details:** Implemented SSR-safe utility hooks with timer/listener cleanup and product hooks with `AbortController` cancellation, stale-request protection via `resolvedKey`, and zero synchronous `setState` in effects (compliant with `eslint-plugin-react-hooks` v7).
- **Testing performed:** `useDebounce.test.ts` (1 test) and `useProducts.test.ts` (2 tests) passing.
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 7: Zustand

- **Status:** `[x] Completed`
- **Objective:** Implement cart, wishlist, and UI stores with persistence middleware and unit tests.
- **Files created:**
  - `src/store/cart.store.ts`
  - `src/store/wishlist.store.ts`
  - `src/store/ui.store.ts`
  - `src/store/index.ts`
  - `src/store/__tests__/cart.store.test.ts`
  - `src/store/__tests__/wishlist.store.test.ts`
- **Files modified:** `src/components/layout/MainLayout.tsx` (wired live cart/wishlist counts and mobile menu state from Zustand), `PROJECT_TASKS.md`
- **Implementation details:** Configured `persist` middleware using `localStorage` for `cart.store.ts` (`shopsphere_cart`) and `wishlist.store.ts` (`shopsphere_wishlist`) with `partialize`, plus non-persisted `ui.store.ts`. Exported focused selectors to minimize re-renders.
- **Testing performed:** `cart.store.test.ts` (4 tests) and `wishlist.store.test.ts` (3 tests) passing.
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 8: Product Listing

- **Status:** `[x] Completed`
- **Objective:** Implement product fetching, `ProductCard`, `ProductGrid`, search, category filtering, sorting, loading skeletons, error handling, and empty states.
- **Files created:**
  - `src/features/products/utils/filterProducts.ts`
  - `src/components/products/ProductCard.tsx`
  - `src/components/products/ProductGrid.tsx`
  - `src/components/products/ProductSkeleton.tsx`
  - `src/components/products/ProductSearch.tsx`
  - `src/components/products/ProductFilters.tsx`
  - `src/components/products/index.ts`
  - `src/components/products/__tests__/ProductCard.test.tsx`
- **Files modified:** `src/features/home/pages/HomePage.tsx`, `src/features/products/pages/ProductsPage.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Built full storefront `HomePage` (hero, highlights, live categories, top-rated featured products, promo banner) and `ProductsPage` (URL-synced search/category/sort params, `useDebounce`, inline desktop filter bar, mobile `Sidebar` filter drawer, skeletons, error retry, empty state).
- **Testing performed:** `ProductCard.test.tsx` (1 test) and `cartAndCurrency.test.ts` (3 tests covering `filterAndSortProducts`) passing.
- **Issues encountered:** Initial `ProductCard.test.tsx` regex `/add/i` matched both "Add" and "Add to wishlist" buttons.
- **Resolution:** Narrowed test query to `/^add$/i`.

## Task 9: Product Details

- **Status:** `[x] Completed`
- **Objective:** Implement dynamic product details page with quantity selector, add to cart, and wishlist integration.
- **Files modified:** `src/features/products/pages/ProductDetailsPage.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Added breadcrumb navigation, high-res framed image, category badge link, rating summary, quantity stepper (`1..99`), stock/shipping indicators, add-to-cart action with dynamic price label, wishlist toggle, loading state, and error fallback with retry.
- **Testing performed:** Verified TypeScript, ESLint, and production build (`ProductDetailsPage` split into its own 6.28 kB chunk).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 10: Shopping Cart

- **Status:** `[x] Completed`
- **Objective:** Implement shopping cart page, quantity controls, removal, totals calculation, persistence, and empty state.
- **Files created:**
  - `src/components/cart/CartItem.tsx`
  - `src/components/cart/CartSummary.tsx`
  - `src/components/cart/index.ts`
- **Files modified:** `src/features/cart/pages/CartPage.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Built memoized `CartItem`, `CartSummary` with free-shipping progress bar, empty state, and a demo checkout `Modal` validated via React Hook Form + Zod (`zodResolver`).
- **Testing performed:** Store and total-calculation unit tests passing; production build verified (`CartPage` lazy chunk 126.58 kB / 38.63 kB gzip).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 11: Wishlist

- **Status:** `[x] Completed`
- **Objective:** Implement wishlist page with remove and move/add-to-cart actions and persistence.
- **Files modified:** `src/features/wishlist/pages/WishlistPage.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Implemented responsive wishlist grid with ratings, prices, add-to-cart action, remove button, clear-wishlist action, toast feedback, and empty state.
- **Testing performed:** Wishlist store tests passing; navigation integration verified; production build verified (`WishlistPage` lazy chunk 3.50 kB / 1.38 kB gzip).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 12: Responsive Optimization

- **Status:** `[x] Completed`
- **Objective:** Optimize mobile, tablet, and desktop layouts, navigation, and product grids.
- **Files modified:** `src/components/products/ProductFilters.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Verified mobile-first responsive grids (`1/2/3/4` columns), drawer navigation on `< md`, mobile filter drawer via `useMediaQuery(BREAKPOINTS.md)`, flexible cart/details stacks, and full-width sort select on small screens (`w-full sm:w-auto sm:min-w-[180px]`).
- **Testing performed:** Visual/class review across breakpoints and clean production CSS build (34.65 kB / 7.11 kB gzip).
- **Issues encountered:** None.
- **Resolution:** N/A.

## Task 13: Performance Optimization

- **Status:** `[x] Completed`
- **Objective:** Verify lazy loading, rendering performance, selector efficiency, bundle size, and remove unnecessary code.
- **Files modified:** `src/app/router.tsx`, `PROJECT_TASKS.md`
- **Implementation details:** Converted all 6 route pages to `React.lazy` + `Suspense`, isolating heavy form/validation code to the `CartPage` chunk. Applied `React.memo` on `ProductCard`/`CartItem`, narrow Zustand selectors, `useMemo` on derived lists/totals, cached `Intl.NumberFormat`, debounced search, explicit image dimensions, and lazy image loading offscreen.
- **Testing performed:** Production Vite build produced clean per-route chunks (`HomePage` 7.18 kB, `ProductsPage` 5.04 kB, `ProductDetailsPage` 6.28 kB, `WishlistPage` 3.50 kB, `NotFoundPage` 0.93 kB, `CartPage` 126.58 kB, shell 377.20 kB / 118.76 kB gzip).
- **Issues encountered:** ESLint `react-refresh/only-export-components` warned on lazy declarations inside `src/app/router.tsx`.
- **Resolution:** Scoped file-level disable comment in `src/app/router.tsx` (pure router config file).

## Task 14: Testing and Quality Assurance

- **Status:** `[x] Completed`
- **Objective:** Complete unit/integration tests, run lint and TypeScript checks, fix issues, and verify all user flows.
- **Files created:**
  - `src/test/fixtures.ts`
  - `src/utils/__tests__/cartAndCurrency.test.ts`
  - `src/app/__tests__/navigation.test.tsx`
- **Files modified:**
  - `src/test/setup.ts` (stubbed `window.scrollTo` for jsdom)
  - `src/components/products/__tests__/ProductCard.test.tsx`
  - `PROJECT_TASKS.md`
- **Implementation details:** Added comprehensive tests for services, stores, hooks, pure utils, `ProductCard`, and route navigation (`Home` -> `Products` -> `Wishlist` -> `Cart` and `NotFound`).
- **Testing performed:**
  - `npm run typecheck` — passed (0 errors).
  - `npm run lint` — passed (0 errors, 0 warnings).
  - `npm run format:check` — passed on all files.
  - `npm run test:run` — 8/8 test files passed, 21/21 tests passed (`1.68s`).
  - `npm run build` — passed (`241ms`).
- **Issues encountered:** `navigation.test.tsx` matched both header and footer Wishlist links; jsdom logged `window.scrollTo` not implemented.
- **Resolution:** Scoped header link queries with `within(screen.getByRole('banner'))` and stubbed `window.scrollTo` in `src/test/setup.ts`.

## Task 15: Documentation and Deployment

- **Status:** `[x] Completed`
- **Objective:** Finalize `README.md`, `ARCHITECTURE.md`, `API_DOCUMENTATION.md`, `CHANGELOG.md`, env instructions, and Vercel/Netlify deployment guides.
- **Files modified:**
  - `README.md`
  - `ARCHITECTURE.md`
  - `API_DOCUMENTATION.md`
  - `CHANGELOG.md`
  - `PROJECT_TASKS.md`
- **Implementation details:** Documented features, architecture, dependency rules, API client/endpoints/limitations, environment setup, scripts, testing overview, and Vercel/Netlify SPA deployment steps.
- **Testing performed:** Prettier formatting verification on all documentation files.
- **Issues encountered:** None.
- **Resolution:** N/A.
