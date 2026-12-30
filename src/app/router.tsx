/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Loader } from '@/components/common';
import { MainLayout } from '@/components/layout';

const HomePage = lazy(() => import('@/features/home/pages/HomePage'));
const ProductsPage = lazy(() => import('@/features/products/pages/ProductsPage'));
const ProductDetailsPage = lazy(() => import('@/features/products/pages/ProductDetailsPage'));
const CartPage = lazy(() => import('@/features/cart/pages/CartPage'));
const WishlistPage = lazy(() => import('@/features/wishlist/pages/WishlistPage'));
const NotFoundPage = lazy(() => import('@/features/home/pages/NotFoundPage'));

function withSuspense(node: ReactNode) {
  return (
    <Suspense
      fallback={
        <div className="app-container py-20">
          <Loader size="lg" label="Loading page..." />
        </div>
      }
    >
      {node}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'products', element: withSuspense(<ProductsPage />) },
      { path: 'products/:id', element: withSuspense(<ProductDetailsPage />) },
      { path: 'cart', element: withSuspense(<CartPage />) },
      { path: 'wishlist', element: withSuspense(<WishlistPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);
