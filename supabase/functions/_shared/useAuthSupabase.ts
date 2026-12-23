import { withRequiredClaims } from "@supabase/server/middleware/required-claims";
import { withSupabaseClient } from "@supabase/server/middleware/client";
import { toHono } from "./toHono.ts";

export function useAuthSupabase() {
  return toHono([
    withRequiredClaims(),
    withSupabaseClient(),
  ]);
}
