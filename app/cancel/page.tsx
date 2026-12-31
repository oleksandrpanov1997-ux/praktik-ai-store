import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-5 px-4 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">
        Оплата отменена. Вы можете вернуться в корзину и попробовать снова.
      </h1>
      <Link
        href="/cart"
        className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
      >
        Вернуться в корзину
      </Link>
    </div>
  );
}
