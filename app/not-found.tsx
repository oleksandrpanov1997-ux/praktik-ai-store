import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 py-14">
      <p className="text-muted">[ТРЕБУЕТСЯ ТЕКСТ]</p>
      <Link href="/" className="text-sm text-accent">
        Главная
      </Link>
    </div>
  );
}
