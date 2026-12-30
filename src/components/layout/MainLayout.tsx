import { Heart, Home, Package, ShoppingCart } from 'lucide-react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import {
  selectCartItemsCount,
  selectIsMobileMenuOpen,
  selectWishlistCount,
  useCartStore,
  useUiStore,
  useWishlistStore,
} from '@/store';
import { cn } from '@/utils/cn';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

const MOBILE_DRAWER_ID = 'mobile-nav-drawer';

const mobileLinks = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/products', label: 'Products', end: false, icon: Package },
  { to: '/wishlist', label: 'Wishlist', end: false, icon: Heart },
  { to: '/cart', label: 'Cart', end: false, icon: ShoppingCart },
];

export function MainLayout() {
  const isMobileMenuOpen = useUiStore(selectIsMobileMenuOpen);
  const openMobileMenu = useUiStore((state) => state.openMobileMenu);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);
  const cartCount = useCartStore(selectCartItemsCount);
  const wishlistCount = useWishlistStore(selectWishlistCount);

  return (
    <div className="bg-background text-text-primary flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="bg-primary sr-only z-50 rounded-md px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenMobileMenu={openMobileMenu}
        isMobileMenuOpen={isMobileMenuOpen}
        mobileMenuId={MOBILE_DRAWER_ID}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

      <Sidebar
        id={MOBILE_DRAWER_ID}
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        title="Menu"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {mobileLinks.map(({ to, label, end, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary',
                )
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </span>
              {to === '/cart' && cartCount > 0 && (
                <span className="bg-primary rounded-full px-2 py-0.5 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
              {to === '/wishlist' && wishlistCount > 0 && (
                <span className="bg-surface-muted text-text-primary rounded-full px-2 py-0.5 text-xs font-semibold">
                  {wishlistCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </Sidebar>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
