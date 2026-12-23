import type { Board, BoardPage, BoardWithUser } from "../types/Board";
import type { Profile } from "../types/Profile";
import type { SupabaseAuthUser } from "../types/SupabaseAuthUser";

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
        (user_id: string): {
          GET: () => Profile;
          PATCH: (
            payload: Partial<Pick<Profile, "nickname" | "profile_image">>,
          ) => Profile;
        };
      };
    };
  };
  auth: {
    v1: {
      signup: {
        POST: () => SupabaseAuthUser;
      };
    };
  };
};
