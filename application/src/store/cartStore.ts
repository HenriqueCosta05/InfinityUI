import { create } from "zustand";

export interface CartState {
  quantities: Map<number, number>;
  addItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  quantities: new Map(),
  addItem: (productId) =>
    set((state) => {
      const next = new Map(state.quantities);
      next.set(productId, (next.get(productId) ?? 0) + 1);
      return { quantities: next };
    }),
  removeItem: (productId) =>
    set((state) => {
      const next = new Map(state.quantities);
      next.delete(productId);
      return { quantities: next };
    }),
  setQuantity: (productId, quantity) =>
    set((state) => {
      const next = new Map(state.quantities);
      if (quantity <= 0) {
        next.delete(productId);
      } else {
        next.set(productId, quantity);
      }
      return { quantities: next };
    }),
  clear: () => set({ quantities: new Map() }),
}));
