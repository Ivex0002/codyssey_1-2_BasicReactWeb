import "@supabase/functions-js/edge-runtime.d.ts";
import { Hono } from "hono";
import type { Board, BoardPage, BoardWithUser } from "@mytypes/Board.ts";
import { supabase_in_deno } from "../_shared/supabase.ts";

const PAGE_SIZE = 10;

const app = new Hono().get("/", async (c) => {
  const page = Math.max(1, Number(c.req.query("page")) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data: boards, count, error } = await supabase_in_deno
    .from("board")
    .select("id, title, content, user_id", { count: "exact" })
    .order("id", { ascending: false })
    .range(from, to);

  if (error) {
    return c.json({ message: error.message }, 500);
  }

  const userIds = [...new Set(boards.map((board) => board.user_id))];

  const { data: profiles, error: profileError } = userIds.length
    ? await supabase_in_deno
      .from("profile")
      .select("user_id, nickname, profile_image")
      .in("user_id", userIds)
    : { data: [], error: null };

  if (profileError) {
    return c.json({ message: profileError.message }, 500);
  }

  const profileMap = new Map(
    profiles.map((profile) => [profile.user_id, profile]),
  );

  const data: BoardWithUser[] = boards.map((board) => ({
    ...board,
    user: profileMap.get(board.user_id)!,
  }));

  const result: BoardPage = {
    data,
    totalPages: Math.ceil((count ?? 0) / PAGE_SIZE),
  };

  return c.json(result);
}).post("/", async (c) => {
  const authorization = c.req.header("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return c.json({ message: "Unauthorized" }, 401);
  }

  // todo : jwt 인증 어디 책임으로 둘건가 판단 필요
  const jwt = authorization.slice(7);

  const body: Omit<Board, "id" | "user_id"> = await c.req.json();
  return;
});

export default app;
