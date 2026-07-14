'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';

interface UIStore {
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isLoading: boolean;
  recentlyViewed: Product[];
  compareProducts: Product[];
  openSearch: () => void;
  closeSearch: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  setLoading: (loading: boolean) => void;
  addRecentlyViewed: (product: Product) => void;
  addCompareProduct: (product: Product) => void;
  removeCompareProduct: (productId: string) => void;
  clearCompare: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      isSearchOpen: false,
      isMobileMenuOpen: false,
      isLoading: true,
      recentlyViewed: [],
      compareProducts: [],
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
      toggleMobileMenu: () => set({ isMobileMenuOpen: !get().isMobileMenuOpen }),
      closeMobileMenu: () => set({ isMobileMenuOpen: false }),
      setLoading: (loading) => set({ isLoading: loading }),
      addRecentlyViewed: (product) => {
        const current = get().recentlyViewed.filter((p) => p.id !== product.id);
        set({ recentlyViewed: [product, ...current].slice(0, 10) });
      },
      addCompareProduct: (product) => {
        if (get().compareProducts.length < 3) {
          set({ compareProducts: [...get().compareProducts, product] });
        }
      },
      removeCompareProduct: (productId) => {
        set({
          compareProducts: get().compareProducts.filter((p) => p.id !== productId),
        });
      },
      clearCompare: () => set({ compareProducts: [] }),
    }),
    {
      name: 'glowaura-ui',
      partialize: (state) => ({ recentlyViewed: state.recentlyViewed }),
    }
  )
);
