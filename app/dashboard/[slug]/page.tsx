import Link from "next/link";
import { redirect } from "next/navigation";
import { getCourseBySlug } from "@/lib/courses";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export default async function CourseMaterialsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-muted">Supabase не настроен</p>
      </div>
    );
  }

  const supabase = await createClient();
  if (!supabase) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-muted">Supabase не настроен</p>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/dashboard/${slug}`);
  }

  const course = await getCourseBySlug(slug);
  if (!course) {
    redirect("/dashboard");
  }

  const { data: courseRow } = await supabase
    .from("courses")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (!courseRow) {
    redirect("/dashboard");
  }

  const { data: order } = await supabase
    .from("orders")
    .select("id")
    .eq("user_id", user.id)
    .eq("course_id", courseRow.id)
    .eq("status", "paid")
    .maybeSingle();

  if (!order) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <Link href="/dashboard" className="text-sm text-muted hover:text-foreground">
        Личный кабинет
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{course.title}</h1>
      <p className="mt-6 text-muted">[ТРЕБУЕТСЯ ТЕКСТ]</p>
    </div>
  );
}
