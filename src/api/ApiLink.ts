import type { Board, BoardWithUser } from "../types/Board";

export type ApiLinks = {
  board: {
    POST: (payload: Omit<Board, "id">) => BoardWithUser;
    // 페이지네이션?
    GET: () => BoardWithUser[];
    (id: number): {
      GET: () => BoardWithUser;
      PUT: (
        payload: Partial<Pick<Board, "title" | "content">>,
      ) => BoardWithUser;
      Delete: () => string;
    };
  };
};
