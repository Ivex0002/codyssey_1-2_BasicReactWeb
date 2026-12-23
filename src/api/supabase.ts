import { createClient } from "@supabase/supabase-js";
import { MY_URLS } from "./MY_URLS";

export const supabase = createClient(
  MY_URLS.SUPABASE_ENDPOINT_URL,
  MY_URLS.PUBLISHABLE_URL,
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  },
);

// supabase project link
// https://supabase.com/dashboard/project/karbpepfwsaakrzfjdah
