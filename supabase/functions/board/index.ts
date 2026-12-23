import "@supabase/functions-js/edge-runtime.d.ts";
import { Hono } from "hono";
import type { Board, BoardPage, BoardWithUser } from "@mytypes/Board.ts";
import { useAuthSupabase } from "../_shared/useAuthSupabase.ts";
import { supabase_public } from "../_shared/supabase.ts";
import { unwrap } from "../_shared/unwrap.ts";

const PAGE_SIZE = 10;

const app = new Hono().basePath("/board");

app.onError((err, c) => {
  console.error(err);

  return c.json(
    {
      name: err.name,
      message: err.message,
      stack: err.stack,
    },
    // 실제 서비스 시에는 유저 쪽에 에러 메시지 직접 노출 x
    // { message: "Internal Server Error" },
    500,
  );
});

// Supabase Edge Function의 verify_jwt 설정이 비활성화 되었는지 확인 필요!!!

// =====================================================
// jwt 인증 불필요한 라우트
// =====================================================
app.get("/", async (c) => {
  const page = Math.max(1, Number(c.req.query("page")) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const rawBoards = await unwrap(
    supabase_public
      .from("board")
      .select("id, title, content, user_id", { count: "exact" })
      .order("id", { ascending: false })
      .range(from, to).overrideTypes<Board[], { merge: false }>(),
  );

  const boards = rawBoards.data ?? [];
  const { count: totalCount } = rawBoards;

  const userIds = [...new Set(boards.map((board) => board.user_id))];

  const rawProfiles = userIds.length
    ? await unwrap(
      supabase_public
        .from("profile")
        .select("user_id, nickname, profile_image")
        .in("user_id", userIds),
    )
    : { data: [] };

  const profiles = rawProfiles.data ?? [];

  const profileMap = new Map(
    profiles.map((profile) => [profile.user_id, profile]),
  );

  const boardWithUserArr: BoardWithUser[] = boards.map((board) => ({
    ...board,
    user: profileMap.get(board.user_id)!,
  }));

  const result: BoardPage = {
    data: boardWithUserArr,
    totalPages: Math.ceil((totalCount ?? 0) / PAGE_SIZE),
  };

  return c.json(result);
});

app.get("/:id", async (c) => {
});

// =====================================================
// jwt 인증 필요한 라우트
// =====================================================
app
  .post("/", useAuthSupabase(), async (c) => {
    const supabase = c.var.supabase;
    const claims = c.var.jwtClaims;

    const body: Omit<Board, "id" | "user_id"> = await c.req.json();

    const data = await unwrap(
      supabase
        .from("board")
        .insert({
          title: body.title,
          content: body.content,
          user_id: claims.sub,
        })
        .select()
        .single(),
    );
    return c.json(data);
  });

export default {
  fetch: app.fetch,
};
