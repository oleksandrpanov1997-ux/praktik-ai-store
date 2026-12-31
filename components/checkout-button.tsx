"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-context";
import { startCheckout } from "@/lib/checkout";

export function CheckoutButton() {
  const router = useRouter();
  const { slugs } = useCart();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setError(null);
    const result = await startCheckout(slugs);
    setPending(false);

    if ("login" in result) {
      router.push("/login?next=/cart");
      return;
    }

    if ("error" in result) {
      setError(result.error);
      return;
    }

    window.location.assign(result.url);
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={onClick}
        disabled={pending || slugs.length === 0}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/90 disabled:opacity-60"
      >
        Перейти к оплате
      </button>
      {error ? <p className="text-sm text-muted">{error}</p> : null}
    </div>
  );
}
