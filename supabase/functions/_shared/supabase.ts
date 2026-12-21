import { createClient } from "@supabase/supabase-js";
import { MY_URLS } from "@myurls";

export const supabase_in_deno = createClient(
  MY_URLS.SUPABASE_PROJECT_URL,
  MY_URLS.PUBLISHABLE_URL,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  },
);
