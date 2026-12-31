import { NextResponse } from "next/server";
import { getCoursesBySlugs } from "@/lib/courses";
import { getSiteUrl } from "@/lib/env";
import { getStripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const stripe = getStripe();
  const siteUrl = getSiteUrl();

  if (!stripe || !siteUrl) {
    return NextResponse.json({ error: "Stripe не настроен" }, { status: 503 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase не настроен" }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Требуется вход" }, { status: 401 });
  }

  let body: { slugs?: unknown };
  try {
    body = (await request.json()) as { slugs?: unknown };
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const slugs = Array.isArray(body.slugs)
    ? body.slugs.filter((item): item is string => typeof item === "string")
    : [];

  if (!slugs.length) {
    return NextResponse.json({ error: "Корзина пуста" }, { status: 400 });
  }

  const courses = await getCoursesBySlugs(slugs);
  if (!courses.length) {
    return NextResponse.json({ error: "Курсы не найдены" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "eur",
      customer_email: user.email,
      success_url: `${siteUrl.replace(/\/$/, "")}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl.replace(/\/$/, "")}/cancel`,
      line_items: courses.map((course) => ({
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: course.price * 100,
          product_data: {
            name: course.title,
            description: course.shortDescription,
          },
        },
      })),
      metadata: {
        user_id: user.id,
        course_ids: courses.map((course) => course.id).join(","),
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Не удалось создать сессию оплаты" },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Не удалось создать сессию оплаты" },
      { status: 500 },
    );
  }
}
