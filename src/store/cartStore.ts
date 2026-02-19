import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, ServerConfiguration } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (configuration: ServerConfiguration) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (configuration) =>
        set((state) => ({
          items: [
            ...state.items,
            {
              id: `${Date.now()}-${Math.random()}`,
              configuration,
              timestamp: Date.now(),
            },
          ],
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'server-cart-storage',
    }
  )
);
