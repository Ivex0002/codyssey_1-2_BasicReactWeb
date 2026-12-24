import { supabase_public } from "./supabase.ts";
import { unwrap } from "./unwrap.ts";
import { Profile } from "@mytypes/Profile.ts";

export async function getUserProfile(user_id: string) {
  const rawProfile = await unwrap(
    supabase_public.from("profile").select("user_id, nickname, profile_image")
      .eq("user_id", user_id).maybeSingle().overrideTypes<
      Profile,
      { merge: false }
    >(),
  );

  const profile = rawProfile.data ??
    { user_id, nickname: "Profile not found", profile_image: null } as Profile;
  return profile;
}
