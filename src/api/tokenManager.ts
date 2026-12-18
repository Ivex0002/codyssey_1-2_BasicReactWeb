import type { SupabaseClient } from "@supabase/supabase-js";

export interface TokenStorage {
  getAccessToken(): Promise<string | null>;
}

export class TokenManager implements TokenStorage {
  private supabase: SupabaseClient;
  constructor(supabase: SupabaseClient) {
    this.supabase = supabase;
  }

  async getAccessToken(): Promise<string | null> {
    const { data, error } = await this.supabase.auth.getSession();

    if (error) throw error;

    return data.session?.access_token ?? null;
  }
}
