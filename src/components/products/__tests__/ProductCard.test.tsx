import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProductCard } from '@/components/products';
import { useCartStore, useWishlistStore } from '@/store';
import { mockProducts } from '@/test/fixtures';

describe('ProductCard', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
    useWishlistStore.setState({ items: [] });
  });

  it('renders product details and supports adding to cart and toggling wishlist', async () => {
    const user = userEvent.setup();
    const product = mockProducts[0]!;

    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );

    expect(screen.getByText(product.title)).toBeInTheDocument();
    expect(screen.getByText('$54.95')).toBeInTheDocument();
    expect(screen.getByText('4.5')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^add$/i }));
    expect(useCartStore.getState().getCartItemsCount()).toBe(1);

    const wishlistButton = screen.getByRole('button', { name: /add to wishlist/i });
    await user.click(wishlistButton);
    expect(useWishlistStore.getState().isWishlisted(product.id)).toBe(true);
    expect(screen.getByRole('button', { name: /remove from wishlist/i })).toBeInTheDocument();
  });
});
