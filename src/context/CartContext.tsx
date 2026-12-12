"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/i18n/translations";
import type { MarketCategory } from "@/interfaces/market";
import { buildLineId, toGa4Item } from "@/lib/cart";
import type { AddToCartInput } from "@/lib/cart";
import { clearStoredCart, loadCart, saveCart } from "@/lib/cart-storage";

export type CartLineType = "product" | "equipment";

/** A selected option, stored as translation keys: `{ key: "roast", value: "medium" }`. */
export interface CartOption {
  key: string;
  value: string;
}

export interface CartItem {
  id: string;
  type: CartLineType;
  productId: string;
  name: string;
  slug: string;
  image: unknown;
  category: MarketCategory;
  /** Empty for equipment, which has no variants. */
  options: CartOption[];
  price: number;
  quantity: number;
  /** The document language the price came from — this is what picks the currency. */
  language: Language;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (input: AddToCartInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  /** The language whose prices are in the cart — falls back to the UI language. */
  cartLanguage: Language;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { t, language } = useLanguage();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from localStorage on mount, migrating a pre-v2 cart if one is there
  useEffect(() => {
    setIsMounted(true);
    setCartItems(loadCart(language));
    // Intentionally runs once: `language` is only the fallback stamp for migration.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save to localStorage whenever cartItems change
  useEffect(() => {
    if (isMounted) {
      saveCart(cartItems);
    }
  }, [cartItems, isMounted]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastMessage(message);
    toastTimer.current = setTimeout(() => {
      setToastMessage(null);
      toastTimer.current = null;
    }, 5000); // long enough to reach the cart link
  };

  const addItem = (input: AddToCartInput) => {
    const options = input.options ?? [];
    const quantity = input.quantity ?? 1;
    const id = buildLineId(input.type, input.productId, options);

    const newItem: CartItem = {
      id,
      type: input.type,
      productId: input.productId,
      name: input.name,
      slug: input.slug,
      image: input.image ?? null,
      category: input.category,
      options,
      price: input.price,
      quantity,
      language,
    };

    // Prices come from per-language documents, so a cart must not mix currencies.
    const currencyWasReset =
      cartItems.length > 0 && cartItems[0]!.language !== language;

    setCartItems((prevItems) => {
      const items = currencyWasReset ? [] : prevItems;

      const existingItem = items.find((item) => item.id === id);
      if (existingItem) {
        return items.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...items, newItem];
    });

    // Handle GA4 event if gtag is available
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "add_to_cart", {
        currency: language === "es" ? "CRC" : "USD",
        value: input.price * quantity,
        items: [toGa4Item(newItem)],
      });
    }

    showToast(currencyWasReset ? t.cart.currencySwitched : t.cart.itemAdded);
  };

  const removeItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return;
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    clearStoredCart();
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartLanguage = cartItems[0]?.language ?? language;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        cartLanguage,
      }}
    >
      {children}

      {/* Global Shopping Cart Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-20 left-4 right-4 md:bottom-6 md:left-auto md:right-6 z-100 bg-[#f6e7d2] border-2 border-[#b82324] text-[#791216] px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 font-gotham"
            role="alert"
            aria-live="polite"
          >
            <div className="bg-[#b82324] text-[#f6e7d2] rounded-full p-1 border border-[#f6e7d2]">
              <Check size={16} strokeWidth={3} />
            </div>
            <span className="font-semibold text-sm grow">{toastMessage}</span>
            <Link
              href={`/${language}/checkout`}
              onClick={() => setToastMessage(null)}
              className="shrink-0 bg-[#b82324] hover:bg-[#791216] text-[#f6e7d2] text-sm font-bold px-4 py-2 rounded-full transition-colors"
            >
              {t.cart.viewCart}
            </Link>
            <button
              onClick={() => setToastMessage(null)}
              className="text-[#791216]/60 hover:text-[#791216] transition-colors"
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
