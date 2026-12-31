import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between">
        <p className="max-w-sm text-sm text-muted">
          Praktik.AI — Практические микрокурсы по ИИ и разработке.
        </p>
        <nav className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-5">
          <Link href="/#courses" className="transition hover:text-foreground">
            Курсы
          </Link>
          <Link href="/dashboard" className="transition hover:text-foreground">
            Личный кабинет
          </Link>
          <Link href="/privacy" className="transition hover:text-foreground">
            Политика конфиденциальности
          </Link>
          <Link href="/terms" className="transition hover:text-foreground">
            Условия использования
          </Link>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted">
          © 2026 Praktik.AI. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
