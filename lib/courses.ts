import { createClient } from "@supabase/supabase-js";
import { COURSES, type Course } from "@/data/courses";
import { getSupabasePublicEnv } from "@/lib/env";

type CourseRow = {
  id: string;
  slug: string;
  title: string;
  price_eur: number;
  badge: string;
  format: string;
  short_description: string;
  full_description: string;
  program: unknown;
};

function mapRow(row: CourseRow): Course | null {
  const program = Array.isArray(row.program)
    ? row.program.filter((item): item is string => typeof item === "string")
    : [];

  if (!row.slug || !row.title) return null;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    price: row.price_eur,
    badge: row.badge,
    format: row.format,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    program,
  };
}

export async function getCourses(): Promise<Course[]> {
  const env = getSupabasePublicEnv();
  if (!env) return COURSES;

  try {
    const supabase = createClient(env.url, env.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await supabase
      .from("courses")
      .select(
        "id, slug, title, price_eur, badge, format, short_description, full_description, program",
      )
      .order("price_eur", { ascending: true });

    if (error || !data?.length) return COURSES;

    const mapped = (data as CourseRow[])
      .map(mapRow)
      .filter((course): course is Course => course !== null);

    return mapped.length ? mapped : COURSES;
  } catch {
    return COURSES;
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  const courses = await getCourses();
  return courses.find((course) => course.slug === slug);
}

export async function getCoursesBySlugs(slugs: string[]): Promise<Course[]> {
  const courses = await getCourses();
  const unique = [...new Set(slugs)];
  return unique
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course): course is Course => Boolean(course));
}
