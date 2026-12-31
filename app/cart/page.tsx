"use client";

import Link from "next/link";
import { CheckoutButton } from "@/components/checkout-button";
import { useCart } from "@/components/cart-context";
import { formatPrice } from "@/data/courses";

export default function CartPage() {
  const { items, total, remove, ready } = useCart();

  if (!ready) {
    return <div className="mx-auto max-w-3xl px-4 py-14" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 py-14">
        <p className="text-lg text-muted">Ваша корзина пока пуста</p>
        <Link
          href="/#courses"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
        >
          Перейти к курсам
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <ul className="space-y-3">
        {items.map((course) => (
          <li
            key={course.slug}
            className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-card p-5"
          >
            <div>
              <p className="font-medium">{course.title}</p>
              <p className="mt-1 text-sm text-muted">{formatPrice(course.price)}</p>
            </div>
            <button
              type="button"
              onClick={() => remove(course.slug)}
              className="text-sm text-muted transition hover:text-foreground"
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-2xl border border-line bg-card p-5">
        <p className="text-2xl font-semibold">{formatPrice(total)}</p>
        <div className="mt-4">
          <CheckoutButton />
        </div>
      </div>
    </div>
  );
}
