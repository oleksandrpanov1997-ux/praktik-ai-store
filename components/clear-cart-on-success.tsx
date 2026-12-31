"use client";

import { useEffect } from "react";
import { useCart } from "@/components/cart-context";

export function ClearCartOnSuccess() {
  const { clear, ready } = useCart();

  useEffect(() => {
    if (ready) clear();
  }, [ready, clear]);

  return null;
}
