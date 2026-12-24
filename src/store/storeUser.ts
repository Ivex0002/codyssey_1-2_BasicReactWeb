import { create } from "zustand";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "../types/Profile";

interface StoreUser {
  user: User | null;
  profile: Profile | null;
  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
}

export const storeUser = create<StoreUser>((set) => ({
  user: null,
  profile: null,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
}));
