import { useEffect } from "react";
import { supabase } from "../api/supabase";
import { storeUser } from "../store/storeUser";
import { api } from "../api/api";

export function Init() {
  const { setUser, setProfile } = storeUser();

  const getProfile = async (user_id: string) => {
    try {
      const profile = await api.functions.v1.profile(user_id).GET();
      setProfile(profile);
    } catch (err) {
      console.error(err);
      setProfile(null);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user ?? null;
      setUser(user);
      user ? getProfile(user.id) : setProfile(null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setUser(user);
      user ? getProfile(user.id) : setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, [setUser, setProfile]);
  return null;
}
