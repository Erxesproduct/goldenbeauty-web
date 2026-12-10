"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getEffectivePrice, getProductById } from "@/lib/catalog";
import type { CartItem, CustomerProfile, ProductRecord, StoredOrder } from "@/lib/types";

const CART_KEY = "goldenbeauty_cart_v1";
const WISHLIST_KEY = "goldenbeauty_wishlist_v1";
const ORDERS_KEY = "goldenbeauty_orders_v1";
const ACCOUNT_KEY = "goldenbeauty_account_v1";

export interface AccountState {
  signedIn: boolean;
  profile: CustomerProfile;
}

const DEFAULT_ACCOUNT: AccountState = {
  signedIn: false,
  profile: {
    fullName: "",
    phone: "",
    email: "",
    city: "Улаанбаатар",
    district: "Баянгол дүүрэг",
    addressLine: "",
    notes: "",
  },
};

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: number[];
  orders: StoredOrder[];
  account: AccountState;
  cartDrawerOpen: boolean;
  quickViewProduct: ProductRecord | null;
  toastMessage: string | null;
  setCartDrawerOpen: (open: boolean) => void;
  setQuickViewProduct: (product: ProductRecord | null) => void;
  addToCart: (productId: number, quantity?: number, selectedOption?: string, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: number, quantity: number, selectedOption?: string) => void;
  removeFromCart: (productId: number, selectedOption?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  saveOrder: (order: StoredOrder) => void;
  getOrderByNumber: (orderNumber: string) => StoredOrder | undefined;
  saveAccount: (next: AccountState) => void;
  signOutAccount: () => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [account, setAccount] = useState<AccountState>(DEFAULT_ACCOUNT);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setCart(safeReadJson<CartItem[]>(CART_KEY, []));
      setWishlist(safeReadJson<number[]>(WISHLIST_KEY, []));
      setOrders(safeReadJson<StoredOrder[]>(ORDERS_KEY, []));
      setAccount(safeReadJson<AccountState>(ACCOUNT_KEY, DEFAULT_ACCOUNT));
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [account, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const addToCart = useCallback(
    (productId: number, quantity = 1, selectedOption?: string, openDrawer = true) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.min(20, Math.round(quantity)));
      setCart((prev) => {
        const existing = prev.find(
          (item) => item.productId === productId && item.selectedOption === selectedOption
        );
        if (existing) {
          return prev.map((item) =>
            item.productId === productId && item.selectedOption === selectedOption
              ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
              : item
          );
        }
        return [...prev, { productId, quantity: safeQty, selectedOption }];
      });
      if (openDrawer) setCartDrawerOpen(true);
      showToast(`${product.name} сагсанд нэмэгдлээ.`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: number, quantity: number, selectedOption?: string) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.selectedOption === selectedOption)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.selectedOption === selectedOption
            ? { ...item, quantity: Math.min(20, Math.round(quantity)) }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: number, selectedOption?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.selectedOption === selectedOption)
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: number) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          showToast(
            exists
              ? `${product.name} хүслийн жагсаалтаас хасагдлаа.`
              : `${product.name} хүслийн жагсаалтад хадгалагдлаа.`
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const saveOrder = useCallback((order: StoredOrder) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.orderNumber !== order.orderNumber)]);
  }, []);

  const getOrderByNumber = useCallback(
    (orderNumber: string) =>
      orders.find((o) => o.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase()),
    [orders]
  );

  const saveAccount = useCallback(
    (next: AccountState) => {
      setAccount(next);
      showToast("Хэрэглэгчийн мэдээлэл хадгалагдлаа.");
    },
    [showToast]
  );

  const signOutAccount = useCallback(() => {
    setAccount((prev) => ({ ...prev, signedIn: false }));
    showToast("Системээс гарлаа.");
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        if (!product) return sum;
        return sum + getEffectivePrice(product) * item.quantity;
      }, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      orders,
      account,
      cartDrawerOpen,
      quickViewProduct,
      toastMessage,
      setCartDrawerOpen,
      setQuickViewProduct,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
      getOrderByNumber,
      saveAccount,
      signOutAccount,
      showToast,
    }),
    [
      hydrated,
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      orders,
      account,
      cartDrawerOpen,
      quickViewProduct,
      toastMessage,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      saveOrder,
      getOrderByNumber,
      saveAccount,
      signOutAccount,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
