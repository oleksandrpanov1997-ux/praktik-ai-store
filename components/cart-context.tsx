"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { COURSES, type Course } from "@/data/courses";

const STORAGE_KEY = "praktik-ai-cart";
const CART_EVENT = "praktik-ai-cart";

type CartContextValue = {
  slugs: string[];
  items: Course[];
  count: number;
  total: number;
  ready: boolean;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  has: (slug: string) => boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function parseSlugs(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CART_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CART_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

function writeSlugs(slugs: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const slugs = useMemo(() => parseSlugs(raw), [raw]);
  const ready = raw !== undefined;

  const add = useCallback((slug: string) => {
    const current = parseSlugs(getSnapshot());
    if (current.includes(slug)) return;
    writeSlugs([...current, slug]);
  }, []);

  const remove = useCallback((slug: string) => {
    writeSlugs(parseSlugs(getSnapshot()).filter((item) => item !== slug));
  }, []);

  const clear = useCallback(() => {
    writeSlugs([]);
  }, []);

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const items = useMemo(
    () =>
      slugs
        .map((slug) => COURSES.find((course) => course.slug === slug))
        .filter((course): course is Course => Boolean(course)),
    [slugs],
  );

  const total = useMemo(
    () => items.reduce((sum, course) => sum + course.price, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      slugs,
      items,
      count: items.length,
      total,
      ready: Boolean(ready),
      add,
      remove,
      clear,
      has,
    }),
    [slugs, items, total, ready, add, remove, clear, has],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
