"use client";

import Link from "next/link";
import { CheckoutButton } from "@/components/checkout-button";
import { useCart } from "@/components/cart-context";
import { CloseIcon } from "@/components/icons";
import { formatPrice } from "@/data/courses";

export function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, total, remove } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-black/60"
        aria-label="Закрыть"
        onClick={onClose}
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-background p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <Link href="/cart" onClick={onClose} className="text-lg font-semibold">
            Корзина
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-muted transition hover:text-foreground"
            aria-label="Закрыть"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4">
            <p className="text-muted">Ваша корзина пока пуста</p>
            <Link
              href="/#courses"
              onClick={onClose}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
            >
              Перейти к курсам
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto">
              {items.map((course) => (
                <li
                  key={course.slug}
                  className="rounded-xl border border-line bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{course.title}</p>
                      <p className="mt-1 text-sm text-muted">
                        {formatPrice(course.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(course.slug)}
                      className="text-sm text-muted transition hover:text-foreground"
                    >
                      Удалить
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-4 text-xl font-semibold">{formatPrice(total)}</p>
              <CheckoutButton />
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
