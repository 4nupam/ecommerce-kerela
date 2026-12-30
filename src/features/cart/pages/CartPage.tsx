import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShoppingCart } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { CartItem, CartSummary } from '@/components/cart';
import { Button, EmptyState, Input, Modal } from '@/components/common';
import { selectCartItems, useCartStore } from '@/store';
import { calculateCartTotal } from '@/utils/calculateCartTotal';
import { formatCurrency } from '@/utils/formatCurrency';

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  address: z.string().trim().min(6, 'Please enter your shipping address.'),
  city: z.string().trim().min(2, 'Please enter your city.'),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

function CartPage() {
  const items = useCartStore(selectCartItems);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const totals = useMemo(() => calculateCartTotal(items), [items]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
    },
  });

  const handleRemoveItem = (productId: number) => {
    removeFromCart(productId);
    toast.info('Item removed from cart');
  };

  const handleClearCart = () => {
    clearCart();
    toast.info('Cart cleared');
  };

  const handleOrderSubmit = (values: CheckoutFormValues) => {
    clearCart();
    reset();
    setIsCheckoutOpen(false);
    toast.success(`Demo order confirmed for ${values.fullName}!`, {
      description: `Summary sent to ${values.email} (no backend order persisted).`,
    });
  };

  if (items.length === 0) {
    return (
      <section className="app-container py-10 sm:py-16">
        <header className="mb-8 space-y-1">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">Shopping Cart</h1>
        </header>

        <EmptyState
          icon={<ShoppingCart className="h-7 w-7" aria-hidden="true" />}
          title="Your cart is empty"
          description="Looks like you haven't added any products yet. Explore our catalog to find something great."
          action={
            <Link
              to="/products"
              className="bg-primary hover:bg-primary-hover inline-flex h-10 items-center rounded-lg px-5 text-sm font-medium text-white shadow-xs transition-colors"
            >
              Browse Products
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="app-container py-8 sm:py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="text-text-secondary text-sm">
            {totals.itemsCount} {totals.itemsCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Link
          to="/products"
          className="text-primary hover:text-primary-hover text-sm font-medium transition-colors"
        >
          Continue shopping
        </Link>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>

        <div className="lg:col-span-4">
          <CartSummary
            totals={totals}
            onCheckout={() => setIsCheckoutOpen(true)}
            onClearCart={handleClearCart}
          />
        </div>
      </div>

      <Modal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title="Demo Checkout"
        description={`Order total: ${formatCurrency(totals.total)}. Note: Fake Store API does not persist orders.`}
        footer={
          <>
            <Button variant="outline" onClick={() => setIsCheckoutOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="checkout-form" isLoading={isSubmitting}>
              Place Demo Order
            </Button>
          </>
        }
      >
        <form
          id="checkout-form"
          onSubmit={handleSubmit(handleOrderSubmit)}
          className="space-y-4"
          noValidate
        >
          <Input
            label="Full name"
            placeholder="Alex Rivera"
            required
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <Input
            label="Email address"
            type="email"
            placeholder="alex@example.com"
            required
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Shipping address"
            placeholder="123 Market Street, Apt 4B"
            required
            error={errors.address?.message}
            {...register('address')}
          />
          <Input
            label="City"
            placeholder="San Francisco"
            required
            error={errors.city?.message}
            {...register('city')}
          />
        </form>
      </Modal>
    </section>
  );
}

export default CartPage;
