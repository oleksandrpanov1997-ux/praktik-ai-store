# Praktik.AI

Интернет-магазин практических микрокурсов. Витрина работает без ключей и берёт каталог из `data/courses.ts`. Оплата, вход и личный кабинет включаются после настройки переменных окружения.

## Локальный запуск

```bash
npm install
cp .env.example .env.local
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Без `.env.local` магазин тоже запускается: каталог, страницы курсов и корзина рендерятся из локальных данных. `POST /api/checkout` и `POST /api/webhooks/stripe` в этом режиме отвечают ошибкой `503`. Страницы `/login` и `/dashboard` показывают «Supabase не настроен».

Сборка и проверка:

```bash
npm run build
npm run lint
```

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните:

- `NEXT_PUBLIC_SITE_URL` — публичный URL сайта, например `http://localhost:3000`
- `NEXT_PUBLIC_SUPABASE_URL` — URL проекта Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — anon-ключ Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — service role ключ Supabase (только сервер)
- `STRIPE_SECRET_KEY` — секретный ключ Stripe
- `STRIPE_WEBHOOK_SECRET` — секрет вебхука Stripe

## Supabase

1. Создайте проект в Supabase.
2. Откройте SQL Editor и выполните файл `supabase/schema.sql`. Он создаёт таблицы `courses` и `orders`, включает RLS и добавляет 3 курса.
3. В Authentication включите вход по Email + Password.
4. Пропишите URL и ключи в `.env.local`.

Политика RLS: курсы читаются публично, пользователь видит только свои заказы. Запись покупок выполняет вебхук через service role.

## Stripe

1. Укажите `STRIPE_SECRET_KEY` и `NEXT_PUBLIC_SITE_URL`.
2. Добавьте endpoint вебхука: `/api/webhooks/stripe`.
3. Подпишитесь на событие `checkout.session.completed`.
4. Для локальной проверки:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Скопируйте webhook secret из вывода `stripe listen` в `STRIPE_WEBHOOK_SECRET`.

Оплата создаёт Checkout Session в евро. В metadata передаются `user_id` и `course_ids`. После `checkout.session.completed` заказ записывается в таблицу `orders`.
