"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import type { MenuItem, SeatingOptionId } from "@/data/restaurant";
import { subscribeSoldOutDishes } from "@/lib/firebase";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationPrefill {
  guests?: number;
  seating?: SeatingOptionId;
  notes?: string;
}

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  reservationOpen: boolean;
  reservationPrefill: ReservationPrefill | null;
  openReservation: (prefill?: ReservationPrefill) => void;
  closeReservation: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  cartItems: CartItem[];
  addToCart: (item: MenuItem) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  selectedDish: MenuItem | null;
  setSelectedDish: (dish: MenuItem | null) => void;
  soldOutIds: string[];
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationPrefill, setReservationPrefill] =
    useState<ReservationPrefill | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [soldOutIds, setSoldOutIds] = useState<string[]>([]);

  useEffect(() => {
    const unsub = subscribeSoldOutDishes(setSoldOutIds);
    return () => unsub();
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("terreno-theme");
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      window.localStorage.setItem("terreno-theme", next);
      return next;
    });
  }, []);

  const openReservation = useCallback((prefill?: ReservationPrefill) => {
    setReservationPrefill(prefill ?? null);
    setCartOpen(false);
    setSelectedDish(null);
    setReservationOpen(true);
  }, []);

  const closeReservation = useCallback(() => {
    setReservationOpen(false);
  }, []);

  const openCart = useCallback(() => {
    setReservationOpen(false);
    setSelectedDish(null);
    setCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setCartOpen(false);
  }, []);

  const addToCart = useCallback((item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, entry) => sum + entry.item.price * entry.quantity,
        0
      ),
    [cartItems]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      reservationOpen,
      reservationPrefill,
      openReservation,
      closeReservation,
      cartOpen,
      openCart,
      closeCart,
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      selectedDish,
      setSelectedDish,
      soldOutIds,
    }),
    [
      theme,
      toggleTheme,
      reservationOpen,
      reservationPrefill,
      openReservation,
      closeReservation,
      cartOpen,
      openCart,
      closeCart,
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      selectedDish,
      soldOutIds,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>{children}</AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProviders");
  }
  return ctx;
}
