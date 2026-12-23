// https://karbpepfwsaakrzfjdah.supabase.co/auth/v1/signup POST 의 응답 데이터
// 프로필 따오려면 한번 더 요청 필요함
export interface SupabaseAuthUser {
    id: string;
    aud: string;
    role: string;
    email: string;
    phone: string;
    confirmation_sent_at: string | null;
    app_metadata: {
        provider: string;
        providers: string[];
    };
    user_metadata: Record<string, unknown>;
    identities: SupabaseAuthIdentity[];
    created_at: string;
    updated_at: string;
    is_anonymous: boolean;
}

interface SupabaseAuthIdentity {
    identity_id: string;
    id: string;
    user_id: string;
    identity_data: Record<string, unknown>;
    provider: string;
    last_sign_in_at: string;
    created_at: string;
    updated_at: string;
}
