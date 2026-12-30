import { Heart, Menu, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { Button } from '@/components/common';

export interface NavbarProps {
  onOpenMobileMenu: () => void;
  isMobileMenuOpen: boolean;
  mobileMenuId: string;
  cartCount?: number;
  wishlistCount?: number;
}

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Products', end: false },
];

export function Navbar({
  onOpenMobileMenu,
  isMobileMenuOpen,
  mobileMenuId,
  cartCount = 0,
  wishlistCount = 0,
}: NavbarProps) {
  return (
    <header className="border-border bg-surface/95 sticky top-0 z-40 h-16 border-b backdrop-blur-xs">
      <div className="app-container flex h-full items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            aria-controls={mobileMenuId}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </Button>

          <Link
            to="/"
            className="text-text-primary flex items-center gap-2 text-lg font-bold tracking-tight"
          >
            <span className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg text-white">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>ShopSphere</span>
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            to="/wishlist"
            aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ''}`}
            className="text-text-secondary hover:bg-surface-muted hover:text-text-primary relative inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="bg-primary absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="text-text-secondary hover:bg-surface-muted hover:text-text-primary relative inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-150"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="bg-primary absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
