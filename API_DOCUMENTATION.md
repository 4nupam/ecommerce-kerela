# ShopSphere – API Documentation

> **Status:** Implemented (`src/services/`).

## Base URL & Configuration

Configured via environment variable in `.env`:

```env
VITE_API_BASE_URL=https://fakestoreapi.com
```

Fallback default: `https://fakestoreapi.com` (`API_BASE_URL` in `src/utils/constants.ts`).

No component hardcodes API URLs. All HTTP requests flow through the centralized Axios instance in `src/services/api.ts`.

## Axios Client (`src/services/api.ts`)

- **Timeout:** `10,000 ms` (`API_TIMEOUT_MS`)
- **Headers:** `Accept: application/json`, `Content-Type: application/json`
- **Interceptors:**
  - Request interceptor ensures `Accept: application/json`.
  - Response interceptor normalizes all failures into a typed `ApiError`.
- **Reusable Methods:** `apiClient.get`, `apiClient.post`, `apiClient.put`, `apiClient.patch`, `apiClient.delete` (all accept `AxiosRequestConfig`, including `AbortSignal`).

### Normalized Error Shape (`ApiError`)

```ts
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  isNetworkError: boolean;
  isTimeout: boolean;
  isCanceled: boolean;
}
```

Use `isApiError(error)` to safely narrow caught values in hooks and services.

## Service Modules & Endpoints

| Method | Path                           | Service Method                               | Description                                 |
| ------ | ------------------------------ | -------------------------------------------- | ------------------------------------------- |
| `GET`  | `/products`                    | `productService.getAll({ signal })`          | Fetch all products                          |
| `GET`  | `/products/:id`                | `productService.getById(id, { signal })`     | Fetch a single product by ID                |
| `GET`  | `/products/category/:category` | `productService.getByCategory(cat, opts)`    | Fetch products in a URL-encoded category    |
| `GET`  | `/products/categories`         | `categoryService.getAll({ signal })`         | Fetch all product category names            |
| `GET`  | `/products/category/:category` | `categoryService.getProductsByCategory(...)` | Delegates to `productService.getByCategory` |

## Response Schema

```ts
export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: ProductRating;
}
```

## API Limitations & Persistence Strategy

Fake Store API is a public mock REST API:

- Cart, authentication, and order mutations are **not permanently persisted** on the backend.
- ShopSphere therefore manages **shopping cart** (`shopsphere_cart`) and **wishlist** (`shopsphere_wishlist`) state client-side using **Zustand + `localStorage` persistence**.
- Product and category reads are live requests against the Fake Store API.
