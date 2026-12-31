"use client";

import Link from "next/link";
import { useState } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { useCart } from "@/components/cart-context";
import { CartIcon, CloseIcon, MenuIcon } from "@/components/icons";

const NAV = [
  { href: "/#courses", label: "Курсы" },
  { href: "/#how", label: "Как это работает" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const { count, ready } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Praktik.AI
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex h-10 items-center rounded-lg border border-line px-3 text-sm font-medium transition hover:border-accent hover:text-accent"
            >
              Войти
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-foreground transition hover:border-accent"
              aria-label="Корзина"
            >
              <CartIcon className="h-5 w-5" />
              {ready && count > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">
                  {count}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line md:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Меню"
            >
              {menuOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-line px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-3 text-sm text-muted">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 transition hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="py-1 transition hover:text-foreground"
              >
                Войти
              </Link>
            </nav>
          </div>
        ) : null}
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
