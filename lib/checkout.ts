export type CheckoutResult =
  | { url: string }
  | { login: true }
  | { error: string };

export async function startCheckout(slugs: string[]): Promise<CheckoutResult> {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slugs }),
  });

  const payload = (await response.json().catch(() => null)) as
    | { url?: string; error?: string }
    | null;

  if (response.status === 401) {
    return { login: true };
  }

  if (!response.ok || !payload?.url) {
    return { error: payload?.error || "Stripe не настроен" };
  }

  return { url: payload.url };
}
