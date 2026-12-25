import { useCallback } from "react";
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

  const from = location.state?.from?.pathname ?? "/";
  const logIn = useCallback(async () => {
    const { email, password } = storeAuth.getState().authForm;
    if (!email || !password) {
      throw new Error("이메일과 비밀번호를 입력하세요.");
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;

    const profile = await api.functions.v1.profile(data.user.id).GET();
    const { setUser, setProfile } = storeUser.getState();
    setUser(data.user);
    setProfile(profile);

    // 로그인 완료되면 이전 화면 혹은 홈으로 리다이렉트
    navigate(from, { replace: true });
  }, [from, navigate]);

  return (
    // 로그인 흐름에 따라 적절한 문구 보여줘야 함
    <ManualRequestState fetchFunction={logIn}>
      {(_, _logIn) => (
        <AuthFormMenu formTargets={LoginFormTargets} req={{ 로그인: _logIn }} />
      )}
    </ManualRequestState>
  );
}
