import Link from "next/link";
import { ClearCartOnSuccess } from "@/components/clear-cart-on-success";

export default function SuccessPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-4 py-14">
      <ClearCartOnSuccess />
      <h1 className="text-3xl font-semibold tracking-tight">
        Оплата прошла успешно! Доступ к курсу открыт.
      </h1>
      <Link
        href="/dashboard"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
      >
        Перейти в личный кабинет
      </Link>
    </div>
  );
}
