"use client";

import { useCart } from "@/components/cart-context";

export function AddToCartButton({
  slug,
  className,
  label = "В корзину",
}: {
  slug: string;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();

  return (
    <button
      type="button"
      onClick={() => add(slug)}
      className={
        className ??
        "inline-flex h-11 items-center justify-center rounded-lg border border-line px-4 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
      }
    >
      {label}
    </button>
  );
}
