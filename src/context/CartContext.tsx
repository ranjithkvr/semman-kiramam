import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import type { CartItem, PackVariant } from '../types';

const STORAGE_KEY = 'semman-kiramam/cart/v1';
const MAX_QUANTITY = 99;

interface CartContextValue {
  items: CartItem[];
  hydrated: boolean;
  totalQuantity: number;
  subtotal: number;
  addItem: (
    productId: string,
    productName: string,
    variant: PackVariant,
    quantity: number
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<CartItem>;
  return (
    typeof item.key === 'string' &&
    typeof item.productId === 'string' &&
    typeof item.productName === 'string' &&
    typeof item.quantity === 'number' &&
    item.quantity > 0 &&
    !!item.variant &&
    typeof item.variant.id === 'string' &&
    typeof item.variant.name === 'string' &&
    typeof item.variant.price === 'number' &&
    typeof item.variant.mrp === 'number' &&
    typeof item.variant.unitRate === 'string'
  );
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Restore the persisted cart once on startup.
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed.filter(isCartItem));
        }
      })
      .catch(() => {
        // A corrupt cart must never block the app; start fresh instead.
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist after hydration so the initial empty state can't overwrite stored data.
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() => {
      // Persistence is best-effort; the in-memory cart keeps working.
    });
  }, [items, hydrated]);

  const addItem = useCallback(
    (productId: string, productName: string, variant: PackVariant, quantity: number) => {
      const amount = clampQuantity(quantity);
      const key = `${productId}::${variant.id}`;
      setItems((previous) => {
        const existing = previous.find((item) => item.key === key);
        if (existing) {
          return previous.map((item) =>
            item.key === key
              ? { ...item, quantity: clampQuantity(item.quantity + amount) }
              : item
          );
        }
        return [...previous, { key, productId, productName, variant, quantity: amount }];
      });
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((previous) =>
      previous.map((item) =>
        item.key === key ? { ...item, quantity: clampQuantity(quantity) } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((previous) => previous.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const totalQuantity = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.variant.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      hydrated,
      totalQuantity,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clear,
    }),
    [items, hydrated, totalQuantity, subtotal, addItem, updateQuantity, removeItem, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}
