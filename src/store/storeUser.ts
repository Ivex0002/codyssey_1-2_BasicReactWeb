import { create } from "zustand";
import type { User } from "@supabase/supabase-js";

interface StoreUser {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const storeUser = create<StoreUser>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
