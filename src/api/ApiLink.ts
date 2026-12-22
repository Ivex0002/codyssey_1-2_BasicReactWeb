import type { Board, BoardPage, BoardWithUser } from "../types/Board";
import type { SupabaseAuthUser } from "../types/SupabaseAuthUser";

export type ApiLinks = {
  functions: {
    v1: {
      board: {
        POST: (payload: Omit<Board, "id" | "user_id">) => BoardWithUser;
        GET: (page: number) => BoardPage;
        (id: number): {
          GET: () => BoardWithUser;
          PUT: (
            payload: Partial<Pick<Board, "title" | "content">>,
          ) => BoardWithUser;
          Delete: () => string;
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
