import { useEffect } from "react";
import { supabase } from "../api/supabase";
import { storeUser } from "../store/storeUser";
import { api } from "../api/api";

export function Init() {
  const { setUser, setProfile, setInitialized } = storeUser();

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
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const user = data.session?.user ?? null;

        setUser(user);

        if (user) {
          await getProfile(user.id);
        } else {
          setProfile(null);
        }
      } finally {
        setInitialized(true);
      }
    })();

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
