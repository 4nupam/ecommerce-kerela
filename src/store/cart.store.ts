import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItemData, Product } from '@/types';
import { calculateCartTotal } from '@/utils/calculateCartTotal';
import { MAX_ITEM_QUANTITY, STORAGE_KEYS } from '@/utils/constants';

export interface CartState {
  items: CartItemData[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
}

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(Math.max(Math.floor(quantity), 1), MAX_ITEM_QUANTITY);
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product, quantity = 1) => {
        const safeQty = clampQuantity(quantity);

        set((state) => {
          const existingIndex = state.items.findIndex((item) => item.product.id === product.id);
          if (existingIndex === -1) {
            return { items: [...state.items, { product, quantity: safeQty }] };
          }

          const updatedItems = state.items.map((item, idx) =>
            idx === existingIndex
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + safeQty, MAX_ITEM_QUANTITY),
                }
              : item,
          );
          return { items: updatedItems };
        });
      },

      removeFromCart: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (!Number.isFinite(quantity) || Math.floor(quantity) <= 0) {
          set((state) => ({
            items: state.items.filter((item) => item.product.id !== productId),
          }));
          return;
        }

        const safeQty = clampQuantity(quantity);
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity: safeQty } : item,
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getCartTotal: () => calculateCartTotal(get().items).total,

      getCartItemsCount: () => calculateCartTotal(get().items).itemsCount,
    }),
    {
      name: STORAGE_KEYS.CART,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartItems = (state: CartState): CartItemData[] => state.items;
export const selectCartItemsCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state: CartState): number => calculateCartTotal(state.items).total;
