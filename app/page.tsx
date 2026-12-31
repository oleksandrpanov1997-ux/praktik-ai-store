import { CourseCard } from "@/components/course-card";
import { Faq } from "@/components/faq";
import { getCourses } from "@/lib/courses";

export default async function HomePage() {
  const courses = await getCourses();

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.22),_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <p className="inline-flex rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-success">
            Практика без воды • Доступ сразу после оплаты
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Короткие практические курсы по ИИ, ботам и сайтам
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Освой конкретный навык за вечер или выходные. Без годовой теории —
            только видео, готовый код и шаблоны, которые сразу приносят результат.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#courses"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-white transition hover:bg-accent/90"
            >
              Выбрать курс
            </a>
            <a
              href="#how"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-line px-5 text-sm font-medium transition hover:border-accent hover:text-accent"
            >
              Как проходит обучение
            </a>
          </div>
          <p className="mt-5 text-sm text-muted">
            Оплата картой через Stripe • Пожизненный доступ • Обновления включены
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3">
        <article className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-lg font-semibold">Формат 2–8 часов</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Не нужно учиться 6 месяцев. Выжимка практики, которую реально пройти
            за выходные.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-lg font-semibold">Готовые материалы</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            К каждому курсу прилагаются шаблоны, промпты, исходный код и
            чек-листы.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-lg font-semibold">Мгновенный доступ</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Сразу после оплаты курс появляется в твоём личном кабинете на
            платформе.
          </p>
        </article>
      </section>

      <section id="courses" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          Флагманские практикумы
        </h2>
        <p className="mt-2 text-muted">
          Выбери направление и начни внедрять уже сегодня.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-semibold tracking-tight">Как это работает</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-line bg-card p-5">
            <p className="text-sm font-medium text-accent">01</p>
            <h3 className="mt-2 text-lg font-semibold">Выбери курс</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Ознакомься с программой и добавь нужный практикум в корзину.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-card p-5">
            <p className="text-sm font-medium text-accent">02</p>
            <h3 className="mt-2 text-lg font-semibold">Оплати через Stripe</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Безопасная оплата картой, Apple Pay или Google Pay в один клик.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-card p-5">
            <p className="text-sm font-medium text-accent">03</p>
            <h3 className="mt-2 text-lg font-semibold">Получи доступ</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Курс и все исходники автоматически откроются в твоём кабинете.
            </p>
          </article>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">FAQ</h2>
        <Faq />
      </section>
    </div>
  );
}
