-- Praktik.AI schema: courses, orders, RLS, seed of 3 courses.
-- Apply in Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  price_eur integer not null,
  badge text not null,
  format text not null,
  short_description text not null,
  full_description text not null,
  program jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid not null references public.courses (id),
  stripe_session_id text not null,
  status text not null default 'paid',
  created_at timestamptz not null default now(),
  unique (stripe_session_id, course_id)
);

create index if not exists orders_user_id_idx on public.orders (user_id);

alter table public.courses enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Courses are publicly readable" on public.courses;
create policy "Courses are publicly readable"
  on public.courses
  for select
  using (true);

drop policy if exists "Users read own orders" on public.orders;
create policy "Users read own orders"
  on public.orders
  for select
  using (auth.uid() = user_id);

insert into public.courses (
  slug,
  title,
  price_eur,
  badge,
  format,
  short_description,
  full_description,
  program
)
values
  (
    'ai-freelance-content',
    'Нейросети для фриланса и контента',
    29,
    'Хит продаж',
    'Практикум • 6 уроков',
    'Научись генерировать тексты, визуалы, контент-планы и коммерческие предложения в 5 раз быстрее с помощью ИИ.',
    'Пошаговый практикум для фрилансеров, маркетологов и экспертов. Разбираем реальные связки нейросетей, которые позволяют закрывать клиентские задачи быстрее и брать больше заказов без выгорания.',
    '[
      "База промпт-инжиниринга: как получать результат с первого раза",
      "Контент-завод: посты, сценарии Reels/Shorts и рассылки за 30 минут",
      "Визуал и обложки: генерация графики под бренд и соцсети",
      "Автоматизация рутины и работа с клиентскими брифами",
      "Упаковка своих услуг с ИИ и повышение чека",
      "Бонус: библиотека из 50+ проверенных промптов"
    ]'::jsonb
  ),
  (
    'telegram-bots-python-ai',
    'Telegram-боты на Python + ИИ за выходные',
    49,
    'Код + шаблоны',
    'Интенсив • 8 уроков',
    'Собери и задеплой своего первого Telegram-бота на Python и Aiogram с подключённым ИИ и приёмом оплат.',
    'Никакой лишней теории. За два вечера ты пройдёшь путь от пустого файла до работающего бота в облаке, который отвечает пользователям через AI API, сохраняет данные и принимает платежи.',
    '[
      "Архитектура бота и настройка окружения (Python + Aiogram 3)",
      "Команды, кнопки, меню и сценарии диалогов (FSM)",
      "Подключение ИИ-моделей: чат-ассистент и обработка запросов",
      "База данных для хранения пользователей и лимитов",
      "Подключение приёма оплат и подписок",
      "Деплой бота на сервер 24/7",
      "Бонус: готовый шаблон бота-ассистента для продажи клиентам",
      "Продвижение и монетизация: как упаковать бота как услугу и находить первых клиентов"
    ]'::jsonb
  ),
  (
    'ai-web-dev-cursor',
    'Сборка сайтов с ИИ (HTML/Tailwind + Cursor)',
    39,
    'Для новичков',
    'Воркшоп • 5 уроков',
    'Создавай современные адаптивные лендинги за один вечер с помощью связки HTML, Tailwind CSS и Cursor.',
    'Практический воркшоп о том, как использовать ИИ-редактор кода для быстрой вёрстки и запуска сайтов. Идеально для запуска своих проектов или заработка на разработке лендингов под ключ.',
    '[
      "Настройка Cursor и правильный рабочий процесс с ИИ",
      "Проектирование структуры и генерация продающего прототипа",
      "Вёрстка адаптивного лендинга на HTML + Tailwind CSS",
      "Анимации, формы заявок и полировка мобильной версии",
      "Публикация сайта на хостинг и привязка домена"
    ]'::jsonb
  )
on conflict (slug) do update set
  title = excluded.title,
  price_eur = excluded.price_eur,
  badge = excluded.badge,
  format = excluded.format,
  short_description = excluded.short_description,
  full_description = excluded.full_description,
  program = excluded.program;
