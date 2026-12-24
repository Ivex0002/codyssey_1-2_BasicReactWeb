import { Hono } from "hono";
import { getUserProfile } from "../_shared/getUserProfile.ts";
import { useAuthSupabase } from "../_shared/useAuthSupabase.ts";
import { Profile } from "@mytypes/Profile.ts";
import { unwrap } from "../_shared/unwrap.ts";

const app = new Hono().basePath("/profile");

// =====================================================
// jwt 인증 불필요한 라우트
// =====================================================
app.get("/:id", async (c) => {
  const userId = c.req.param("id");

  const profile = await getUserProfile(userId);

  return c.json(profile);
});

// =====================================================
// jwt 인증 필요한 라우트
// =====================================================
app.patch("/", useAuthSupabase(), async (c) => {
  const supabase = c.var.supabase;
  const claims = c.var.jwtClaims;

  const body: Partial<Pick<Profile, "nickname" | "profile_image">> = await c.req
    .json();

  if (Object.keys(body).length === 0) {
    return c.json({ error: "No fields to update" }, 400);
  }

  const rawProfile = await unwrap(
    supabase.from("profile").update(body).eq("user_id", claims.sub).select(
      "user_id, nickname, profile_image",
    ).maybeSingle().overrideTypes<Profile, { merge: false }>(),
  );

  if (!rawProfile.data) {
    return c.json({ error: "Profile not found" }, 404);
  }

  return c.json(rawProfile.data);
});
export default {
  fetch: app.fetch,
};
