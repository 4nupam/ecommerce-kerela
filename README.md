# ShopSphere

A production-oriented e-commerce frontend built with React 19, TypeScript, Vite 8, Tailwind CSS v4, Zustand v5, React Router v7, Axios, React Hook Form + Zod, and the Fake Store API.

## Features

- **Home Storefront:** Hero section, live product categories, top-rated featured products, service highlights, and promotional banner.
- **Product Catalog (`/products`):** Live Fake Store API integration, URL-synced search (debounced), category filtering, sorting (Featured, Price Low/High, Highest Rated, Name A–Z), mobile filter drawer, loading skeletons, error recovery, and empty states.
- **Product Details (`/products/:id`):** Breadcrumb navigation, product gallery framing, rating summary, quantity selector, add to cart, and wishlist toggle.
- **Shopping Cart (`/cart`):** Persistent client-side cart (`localStorage`), quantity controls, item removal, live subtotal/shipping/total calculation, free-shipping progress bar, empty state, and demo checkout modal validated with React Hook Form + Zod.
- **Wishlist (`/wishlist`):** Persistent saved items (`localStorage`), one-click add to cart, item removal, and empty state.
- **Quality & UX:** Centralized CSS design tokens, accessible semantic HTML, native `<dialog>` modals/drawers, React Error Boundary, route-level lazy loading & code splitting, and toast notifications via Sonner.

## Tech Stack

- **Core:** React 19, TypeScript 6 (`strict` + `noUncheckedIndexedAccess`), Vite 8
- **Styling:** Tailwind CSS v4 with centralized CSS variables (`src/styles/theme.css`)
- **Routing:** React Router DOM v7 (`createBrowserRouter` + `React.lazy`)
- **State Management:** Zustand v5 (`persist` middleware for cart and wishlist)
- **HTTP Client:** Axios with interceptors and typed error normalization
- **Forms & Validation:** React Hook Form, Zod, `@hookform/resolvers`
- **Icons & Notifications:** Lucide React, Sonner
- **Quality & Testing:** ESLint 10, Prettier (`prettier-plugin-tailwindcss`), Vitest 5, React Testing Library

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start development server
npm run dev
```

### Environment Variables

| Variable            | Required | Default                    | Description                          |
| ------------------- | -------- | -------------------------- | ------------------------------------ |
| `VITE_API_BASE_URL` | No       | `https://fakestoreapi.com` | Base URL for the Fake Store REST API |

## Available Scripts

| Command                | Description                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start Vite development server           |
| `npm run build`        | Type-check and build for production     |
| `npm run preview`      | Preview production build locally        |
| `npm run typecheck`    | Run strict TypeScript checks (`tsc -b`) |
| `npm run lint`         | Run ESLint across the repository        |
| `npm run lint:fix`     | Auto-fix ESLint issues                  |
| `npm run format`       | Format files with Prettier              |
| `npm run format:check` | Verify Prettier formatting              |
| `npm run test`         | Run Vitest in watch mode                |
| `npm run test:run`     | Run Vitest once for CI/verification     |

## Testing

Tests live alongside each layer under `__tests__/` and use shared fixtures in `src/test/fixtures.ts`:

- Services (`productService`, `categoryService`)
- Zustand stores (`cart.store`, `wishlist.store`)
- Custom hooks (`useDebounce`, `useProducts`)
- Pure utilities (`formatCurrency`, `formatCategoryLabel`, `calculateCartTotal`, `filterAndSortProducts`)
- Components (`ProductCard`)
- Route navigation integration (`Home` → `Products` → `Wishlist` → `Cart` and `NotFound`)

## Deployment

Build output is emitted to `dist/`. Because ShopSphere uses client-side routing (`createBrowserRouter`), configure your host to rewrite unknown paths to `/index.html`.

### Vercel

1. Import the repository in Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Optional env var: `VITE_API_BASE_URL=https://fakestoreapi.com`
5. Add a `vercel.json` rewrite if needed:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify

1. Connect the repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Optional env var: `VITE_API_BASE_URL=https://fakestoreapi.com`
5. Add a `public/_redirects` file for SPA routing:

```text
/*  /index.html  200
```

## API Limitations

Fake Store API is a public mock REST API and does not permanently persist carts, authentication, or orders. Cart and wishlist data are persisted client-side via Zustand + `localStorage`. Demo checkout validates shipping input client-side without charging or submitting an order to a live payment backend.

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Architecture, layers, state, and performance design
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) — Axios client, interceptors, endpoints, and types
- [PROJECT_TASKS.md](./PROJECT_TASKS.md) — Sequential task tracker and verification log
- [CHANGELOG.md](./CHANGELOG.md) — Release and milestone history
