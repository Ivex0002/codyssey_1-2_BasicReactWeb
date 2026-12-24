import type { User } from "@supabase/supabase-js";
// https://karbpepfwsaakrzfjdah.supabase.co/auth/v1/signup POST 의 응답 데이터
// 프로필 따오려면 한번 더 요청 필요함
export interface SupabaseSignup {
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

export interface SupabaseLogin {
    access_token: string;
    token_type: string;
    expires_in: number;
    expires_at: number;
    refresh_token: string;
    weak_password: boolean;
    user: User;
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

// import type { User } from "@supabase/supabase-js"; 에 있음
// interface SupabaseUser {
//     id: string;
//     aud: string;
//     role: string;
//     email: string;
//     email_confirmed_at: string;
//     phone: string;
//     confirmed_at: string;
//     last_sign_in_at: string;
//     app_metadata: {
//         provider: string;
//         providers: string[];
//     };
//     user_metadata: {
//         email_verified: boolean;
//     };
//     identities: SupabaseAuthIdentity[];
//     created_at: string;
//     updated_at: string;
//     is_anonymous: boolean;
// }
