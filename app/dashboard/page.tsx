import Link from "next/link";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

type OrderRow = {
  id: string;
  course_id: string;
  courses:
    | {
        slug: string;
        title: string;
      }
    | {
        slug: string;
        title: string;
      }[]
    | null;
};

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-semibold tracking-tight">Личный кабинет</h1>
        <p className="mt-4 text-muted">Supabase не настроен</p>
      </div>
    );
  }

  const supabase = await createClient();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-3xl font-semibold tracking-tight">Личный кабинет</h1>
        <p className="mt-4 text-muted">Supabase не настроен</p>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const { data } = await supabase
    .from("orders")
    .select("id, course_id, courses(slug, title)")
    .eq("user_id", user.id)
    .eq("status", "paid");

  const orders = (data ?? []) as OrderRow[];
  const courses = orders
    .map((order) => {
      const course = Array.isArray(order.courses)
        ? order.courses[0]
        : order.courses;
      return course ? { orderId: order.id, ...course } : null;
    })
    .filter((course): course is { orderId: string; slug: string; title: string } =>
      Boolean(course),
    );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Личный кабинет</h1>
        <LogoutButton />
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-muted">У вас пока нет купленных курсов</p>
          <Link
            href="/#courses"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
          >
            Выбрать курс
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {courses.map((course) => (
            <li
              key={course.orderId}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="font-medium">{course.title}</p>
              <Link
                href={`/dashboard/${course.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white"
              >
                Открыть материалы
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
