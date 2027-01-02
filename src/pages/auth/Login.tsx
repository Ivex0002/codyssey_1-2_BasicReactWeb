import { useCallback, useEffect } from "react";
import { supabase } from "../../api/supabase";
import { ManualRequestState } from "../../components/common/RequestState";
import {
  AuthFormMenu,
  type AuthFormData,
} from "../../components/form/AuthFormMenu";
import { storeAuth } from "../../store/storeAuth";
import { api } from "../../api/api";
import { storeUser } from "../../store/storeUser";
import { useLocation, useNavigate } from "react-router-dom";

type LoginArgs = Pick<AuthFormData, "email" | "password">;
const LoginFormTargets: (keyof LoginArgs)[] = ["email", "password"];

export function LogIn() {
  const navigate = useNavigate();
  const location = useLocation();
  // 로그인 한 상태에서 url 접근 방어
  const { user } = storeUser();

  const from = location.state?.from?.pathname ?? "/";

  const logIn = useCallback(async () => {
    const { setUser, setProfile, setInitialized } = storeUser.getState();
    const { authForm, setEmpty } = storeAuth.getState();
    const { email, password } = authForm;
    if (!email || !password) {
      throw new Error("이메일과 비밀번호를 입력하세요.");
    }

    setInitialized(false);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      const profile = await api.functions.v1.profile(data.user.id).GET();

      setUser(data.user);
      setProfile(profile);

      // 로그인 완료시 스토어 초기화, 진입지점으로 폴백
      setEmpty();
      navigate(from, { replace: true });
    } finally {
      setInitialized(true);
    }
  }, [from, navigate]);

  useEffect(() => {
    if (user) {
      navigate(`/profile/${user.id}`, { replace: true });
    }
  }, [user, navigate]);

  return (
    <ManualRequestState fetchFunction={logIn} target="로그인">
      {(_, _logIn) => (
        <AuthFormMenu
          formTargets={LoginFormTargets}
          req={{ 로그인: _logIn }}
          linkTo={{ 회원가입: "/signup" }}
          targetStore={storeAuth}
          name="LogIn"
        />
      )}
    </ManualRequestState>
  );
}
