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
        POST: (payload: Omit<Board, "id" | "user_id">) => BoardWithUser;
        GET: (page: number) => BoardPage;
        (id: number): {
          GET: () => BoardWithUser;
          PATCH: (
            payload: Partial<Pick<Board, "title" | "content">>,
          ) => BoardWithUser;
          DELETE: () => { success: boolean };
        };
      };
      profile: {
        PATCH: (
          payload: Partial<Pick<Profile, "nickname" | "profile_image">>,
        ) => Profile;
        (user_id: string): {
          GET: () => Profile;
        };
      };
    };
  };
  auth: {
    v1: {
      // login
      "token?grant_type=password": {
        POST: (payload: EmailPassword) => SupabaseLogin;
      };
      // 기본 제공되는 supabase auth
      // 프로필 내용은 x
      signup: {
        POST: (payload: EmailPassword) => SupabaseSignup;
      };
      logout: {
        POST: () => null;
      };
      admin: {
        users: {
          // 실제 나오는 데이터 보고 타입 맞추기
          DELETE: (user_id: string) => null;
        };
      };
    };
  };
};
