import type { Board, BoardPage, BoardWithUser } from "../types/Board";

export type ApiLinks = {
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
