"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/data/products";

export type CurrencyCode = "USD" | "PKR";

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedVariant?: string;
}

interface StoreState {
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    quantity?: number,
    selectedColor?: string,
    selectedVariant?: string,
    openDrawer?: boolean
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  language: string;
  setLanguage: (language: string) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export const PKR_RATE = 278;
export const FREE_SHIPPING_THRESHOLD_USD = 250;

export function formatMoney(amountUsd: number, currency: CurrencyCode): string {
  if (currency === "PKR") {
    const pkr = Math.round((amountUsd * PKR_RATE) / 100) * 100;
    return `Rs ${pkr.toLocaleString("en-US")}`;
  }
  return `$${Math.round(amountUsd).toLocaleString("en-US")}`;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      addToCart: (
        product,
        quantity = 1,
        selectedColor,
        selectedVariant,
        openDrawer = true
      ) => {
        const color = selectedColor || product.colors[0]?.name || "Standard";
        const variant = selectedVariant || product.variants?.[0] || "Standard";
        const key = `${product.id}__${color}__${variant}`;

        set((state) => {
          const existing = state.cart.find((item) => item.key === key);
          const updatedCart = existing
            ? state.cart.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              )
            : [
                ...state.cart,
                {
                  key,
                  product,
                  quantity,
                  selectedColor: color,
                  selectedVariant: product.variants ? variant : undefined,
                },
              ];

          return {
            cart: updatedCart,
            isCartOpen: openDrawer ? true : state.isCartOpen,
            toastMessage: `Added ${product.title} to bag`,
          };
        });
      },

      removeFromCart: (key) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        })),

      updateQuantity: (key, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.key !== key) };
          }
          return {
            cart: state.cart.map((item) =>
              item.key === key ? { ...item, quantity } : item
            ),
          };
        }),

      clearCart: () => set({ cart: [] }),

      wishlist: [],
      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
            toastMessage: exists
              ? "Removed from saved items"
              : "Saved to wishlist",
          };
        }),

      isInWishlist: (productId) => get().wishlist.includes(productId),

      isSearchOpen: false,
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),

      quickViewProduct: null,
      openQuickView: (product) => set({ quickViewProduct: product }),
      closeQuickView: () => set({ quickViewProduct: null }),

      currency: "PKR",
      setCurrency: (currency) => set({ currency }),

      language: "English",
      setLanguage: (language) => set({ language }),

      toastMessage: null,
      showToast: (msg) => set({ toastMessage: msg }),
      clearToast: () => set({ toastMessage: null }),
    }),
    {
      name: "mj-store-storage-v3",
      storage: createJSONStorage(() => {
        if (typeof window !== "undefined") {
          return window.localStorage;
        }
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        currency: state.currency,
        language: state.language,
      }),
    }
  )
);
