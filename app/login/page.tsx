import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/env";

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Войти</h1>
      <div className="rounded-2xl border border-line bg-card p-5">
        <Suspense>
          <AuthForm configured={configured} />
        </Suspense>
      </div>
    </div>
  );
}
