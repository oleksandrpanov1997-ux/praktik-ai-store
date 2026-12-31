import { NextResponse } from "next/server";
import { getStripeWebhookSecret } from "@/lib/env";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = getStripeWebhookSecret();

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ error: "Stripe не настроен" }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Нет подписи Stripe" }, { status: 400 });
  }

  const rawBody = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Неверная подпись Stripe" }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true });
  }

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase не настроен" }, { status: 503 });
  }

  const session = event.data.object;
  const userId = session.metadata?.user_id;
  const courseIds = session.metadata?.course_ids
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (!userId || !courseIds?.length) {
    return NextResponse.json({ error: "Нет metadata" }, { status: 400 });
  }

  const uuidLike = courseIds.every((id) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    ),
  );

  const query = admin.from("courses").select("id, slug");
  const { data: courses, error: coursesError } = uuidLike
    ? await query.in("id", courseIds)
    : await query.in("slug", courseIds);

  if (coursesError || !courses?.length) {
    return NextResponse.json({ error: "Курсы не найдены" }, { status: 400 });
  }

  const rows = courses.map((course) => ({
    user_id: userId,
    course_id: course.id,
    stripe_session_id: session.id,
    status: "paid",
  }));

  const { error: insertError } = await admin.from("orders").upsert(rows, {
    onConflict: "stripe_session_id,course_id",
    ignoreDuplicates: true,
  });

  if (insertError) {
    return NextResponse.json({ error: "Не удалось сохранить заказ" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
