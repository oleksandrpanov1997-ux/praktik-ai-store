import { createClient } from "@supabase/supabase-js";
import { getSupabaseServiceEnv } from "@/lib/env";

export function createAdminClient() {
  const env = getSupabaseServiceEnv();
  if (!env) return null;
  return createClient(env.url, env.serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
