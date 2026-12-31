export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-3xl font-semibold tracking-tight">
        Политика конфиденциальности
      </h1>
      <ul className="mt-6 list-disc space-y-3 pl-5 text-muted">
        <li>
          Мы собираем только email и имя для создания аккаунта и выдачи доступа к
          купленным курсам.
        </li>
        <li>
          Данные банковских карт обрабатываются напрямую на стороне Stripe — мы
          их не храним и не видим.
        </li>
        <li>
          Мы не передаём личные данные третьим лицам. По вопросам удаления
          аккаунта пишите на [ТРЕБУЕТСЯ ТЕКСТ: email/Telegram].
        </li>
      </ul>
    </div>
  );
}
