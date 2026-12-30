import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MainLayout } from '@/components/layout';
import CartPage from '@/features/cart/pages/CartPage';
import HomePage from '@/features/home/pages/HomePage';
import NotFoundPage from '@/features/home/pages/NotFoundPage';
import ProductsPage from '@/features/products/pages/ProductsPage';
import WishlistPage from '@/features/wishlist/pages/WishlistPage';
import { categoryService, productService } from '@/services';
import { mockCategories, mockProducts } from '@/test/fixtures';
import { useCartStore, useWishlistStore } from '@/store';

function renderWithRoutes(initialEntry = '/') {
  const testRouter = createMemoryRouter(
    [
      {
        path: '/',
        element: <MainLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'products', element: <ProductsPage /> },
          { path: 'cart', element: <CartPage /> },
          { path: 'wishlist', element: <WishlistPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );

  return render(<RouterProvider router={testRouter} />);
}

describe('application navigation', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    useCartStore.setState({ items: [] });
    useWishlistStore.setState({ items: [] });

    vi.spyOn(productService, 'getAll').mockResolvedValue(mockProducts);
    vi.spyOn(categoryService, 'getAll').mockResolvedValue(mockCategories);
  });

  it('navigates from Home to Products, Cart, and Wishlist', async () => {
    const user = userEvent.setup();
    renderWithRoutes('/');

    expect(
      screen.getByRole('heading', { name: /modern essentials built for everyday living/i }),
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Everyday Canvas Backpack')).toBeInTheDocument();
    });

    const header = screen.getByRole('banner');

    await user.click(within(header).getByRole('link', { name: 'Products' }));
    expect(await screen.findByRole('heading', { name: 'All Products' })).toBeInTheDocument();

    await user.click(within(header).getByRole('link', { name: /wishlist/i }));
    expect(await screen.findByRole('heading', { name: 'Wishlist' })).toBeInTheDocument();

    await user.click(within(header).getByRole('link', { name: /shopping cart/i }));
    expect(await screen.findByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument();
  });

  it('renders NotFoundPage for unknown routes', () => {
    renderWithRoutes('/non-existent-route');
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});
