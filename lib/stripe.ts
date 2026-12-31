import Stripe from "stripe";
import { getStripeSecretKey } from "@/lib/env";

export function getStripe(): Stripe | null {
  const secretKey = getStripeSecretKey();
  if (!secretKey) return null;
  return new Stripe(secretKey);
}
