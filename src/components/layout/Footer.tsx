import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border bg-surface border-t">
      <div className="app-container py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 sm:col-span-2">
            <Link
              to="/"
              className="text-text-primary inline-flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <span className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg text-white">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>ShopSphere</span>
            </Link>
            <p className="text-text-secondary max-w-md text-sm leading-relaxed">
              Thoughtfully curated essentials with clean navigation, fast client-side cart and
              wishlist persistence, and live catalog data from the Fake Store API.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-text-primary text-sm font-semibold">Shop</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/products"
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-text-secondary hover:text-primary transition-colors"
                >
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-text-primary text-sm font-semibold">About</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              Demo storefront built with React, TypeScript, Tailwind CSS, Zustand, and React Router.
              Cart and wishlist are persisted locally in your browser.
            </p>
          </div>
        </div>

        <div className="border-border text-text-muted mt-10 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row">
          <p>&copy; {currentYear} ShopSphere. All rights reserved.</p>
          <p>Product data provided by Fake Store API.</p>
        </div>
      </div>
    </footer>
  );
}
