import { supabase } from "../../api/supabase";
import { ManualRequestState } from "../common/RequestState";

export function LogoutButton() {
  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    console.error(error);
  };

  return (
    <ManualRequestState fetchFunction={logout} target="로그아웃">
      {(_, _logout) => (
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-red-900 dark:hover:bg-red-950/40 dark:hover:text-red-400"
          onClick={_logout}
        >
          logout
        </button>
      )}
    </ManualRequestState>
  );
}
