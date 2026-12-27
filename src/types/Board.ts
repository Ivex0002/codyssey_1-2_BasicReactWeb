import type { Profile } from "./Profile";

export interface Board {
  id: number;
  title: string;
  content: string;
  user_id: string;
}

export interface BoardWithUser extends Board {
  user: Profile;
}

export interface BoardPage {
  boards: BoardWithUser[];
  totalPages: number;
}

export type CreateBoard = Omit<Board, "id" | "user_id">;
export type UpdateBoard = Partial<CreateBoard>;
