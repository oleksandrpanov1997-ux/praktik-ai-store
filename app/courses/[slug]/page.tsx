import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { BuyNowButton } from "@/components/buy-now-button";
import { formatPrice } from "@/data/courses";
import { getCourseBySlug, getCourses } from "@/lib/courses";

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  return { title: course ? `${course.title} · Praktik.AI` : "Praktik.AI" };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <nav className="text-sm text-muted">
        <Link href="/" className="transition hover:text-foreground">
          Главная
        </Link>
        {" / "}
        <Link href="/#courses" className="transition hover:text-foreground">
          Курсы
        </Link>
        {" / "}
        <span className="text-foreground">{course.title}</span>
      </nav>

      <p className="mt-6 inline-flex rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
        {course.badge}
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {course.title}
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">{course.fullDescription}</p>
      <p className="mt-4 text-sm text-muted">{course.format}</p>
      <p className="mt-4 text-3xl font-semibold">{formatPrice(course.price)}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
        <BuyNowButton slug={course.slug} />
        <AddToCartButton slug={course.slug} label="Добавить в корзину" />
      </div>

      <section className="mt-10 rounded-2xl border border-line bg-card p-5">
        <h2 className="text-xl font-semibold">Что внутри</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-muted">
          {course.program.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
