import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatPrice, type Course } from "@/data/courses";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_0_40px_rgba(99,102,241,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
          {course.badge}
        </span>
        <span className="text-xs text-muted">{course.format}</span>
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-foreground">
        {course.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted">
        {course.shortDescription}
      </p>
      <p className="mt-5 text-2xl font-semibold tracking-tight">
        {formatPrice(course.price)}
      </p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white transition hover:bg-accent/90"
        >
          Подробнее
        </Link>
        <AddToCartButton slug={course.slug} className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-line px-4 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent" />
      </div>
    </article>
  );
}
