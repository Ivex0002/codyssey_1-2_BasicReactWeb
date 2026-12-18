import { useEffect } from "react";
import { supabase } from "../api/supabase";
import { storeUser } from "../store/storeUser";

export function Init() {
  const { setUser } = storeUser();
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      -setUser(data.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);
  return null;
}
