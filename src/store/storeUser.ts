import { create } from "zustand";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "../types/Profile";

interface StoreUser {
  user: User | null;
  profile: Profile | null;
  isInitialized: boolean;

  setUser: (user: User | null) => void;
  setProfile: (profile: Profile | null) => void;
  setInitialized: (value: boolean) => void;
}

export const storeUser = create<StoreUser>((set) => ({
  user: null,
  profile: null,
  isInitialized: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setInitialized: (value) => set({ isInitialized: value }),
}));
