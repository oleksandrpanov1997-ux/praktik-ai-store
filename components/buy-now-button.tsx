"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { startCheckout } from "@/lib/checkout";

export function BuyNowButton({ slug }: { slug: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setError(null);
    const result = await startCheckout([slug]);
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
        disabled={pending}
        className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/90 disabled:opacity-60"
      >
        Купить сейчас
      </button>
      {error ? <p className="text-sm text-muted">{error}</p> : null}
    </div>
  );
}
