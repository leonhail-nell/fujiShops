import { create } from "zustand";

/**
 * Cross-feature UI state — drawers, modals, search overlay open/closed.
 * Kept separate from cart/auth so component re-renders stay surgical.
 */
interface UIState {
  cartDrawerOpen: boolean;
  searchOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  cartDrawerOpen: false,
  searchOpen: false,
  openCart: () => set({ cartDrawerOpen: true }),
  closeCart: () => set({ cartDrawerOpen: false }),
  toggleCart: () => set((s) => ({ cartDrawerOpen: !s.cartDrawerOpen })),
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
}));
