import { createClient } from "@supabase/supabase-js";

import type { WaitlistPayload } from "@/types";

export async function saveWaitlistSignup(payload: WaitlistPayload) {
  const provider = process.env.WAITLIST_PROVIDER ?? "supabase";

  if (provider !== "supabase") {
    throw new Error(`Unsupported waitlist provider: ${provider}`);
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const table = process.env.SUPABASE_WAITLIST_TABLE ?? "waitlist_signups";

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Waitlist storage is not configured.");
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { error } = await supabase.from(table).insert({
    email: payload.email.toLowerCase(),
    first_name: payload.firstName || null,
    source: payload.source || "landing-page",
    locale: payload.locale,
  });

  if (!error) {
    return;
  }

  if (error.code === "23505") {
    throw new Error("This email is already on the waitlist.");
  }

  throw new Error("We could not save your spot right now.");
}
