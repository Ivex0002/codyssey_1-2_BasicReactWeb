import type { EmailPassword } from "../types/AuthForm";
import type { Board, BoardPage, BoardWithUser } from "../types/Board";
import type { Profile } from "../types/Profile";
import type { SupabaseLogin, SupabaseSignup } from "../types/SupabaseAuthUser";

// todo
// board : get, post 는 작성 완료함
//    (id) : get, put, del 작성 해야함
// auth 는 기본 제공 템플릿대로 로그인, 로그아웃, 회원가입, 탈퇴 작성 필요함
export type ApiLinks = {
  functions: {
    v1: {
      board: {
        POST: (
          payload: Omit<Board, "id" | "user_id">,
        ) => { res: BoardWithUser };
        GET: (page: number) => { res: BoardPage };
        (id: number): {
          GET: () => { res: BoardWithUser };
          PATCH: (
            payload: Partial<Pick<Board, "title" | "content">>,
          ) => { res: BoardWithUser };
          DELETE: () => { res: { success: boolean } };
        };
      };
      profile: {
        PATCH: (
          payload: Partial<Pick<Profile, "nickname" | "profile_image">>,
        ) => { res: Profile };
        (user_id: string): {
          GET: () => { res: Profile };
        };
      };
    };
  };
  auth: {
    v1: {
      // login
      "token?grant_type=password": {
        POST: (payload: EmailPassword) => { res: SupabaseLogin };
      };
      // supabase auth + custom profile(트리거) 형태이기 때문에 회원가입시 총 2개 과정이 필요함
      // signup().then(profile.PATCH())
      // supabase auth 디폴트 설정이 회원가입시에는 엑세스 토큰 미발급임
      // https://supabase.com/dashboard/project/karbpepfwsaakrzfjdah/auth/providers
      // 여기서 confirm email 비활성화 해야됨
      signup: {
        POST: (payload: EmailPassword) => { res: SupabaseSignup };
      };
      logout: {
        POST: () => { res: null };
      };
      admin: {
        users: {
          // 실제 나오는 데이터 보고 타입 맞추기
          DELETE: (user_id: string) => { res: null };
        };
      };
    };
  };
};
