import { useCallback, useEffect } from "react";
import {
  AuthFormMenu,
  type AuthFormData,
} from "../../components/form/AuthFormMenu";
import { ManualRequestState } from "../../components/common/RequestState";
import { storeUser } from "../../store/storeUser";
import { useNavigate } from "react-router-dom";
import { storeSignUp } from "../../store/storeAuth";
import { supabase } from "../../api/supabase";
import { api } from "../../api/api";

type SignUpArgs = Pick<
  AuthFormData,
  "email" | "password" | "nickname" | "profileUrl"
>;
const signUpFormTargets: (keyof SignUpArgs)[] = [
  "email",
  "password",
  "nickname",
  "profileUrl",
];

export function SignUp() {
  const navigate = useNavigate();
  // 로그인 한 상태에서 url 접근 방어
  const { user } = storeUser();

  const signUp = useCallback(async () => {
    const { setUser, setProfile, setInitialized } = storeUser.getState();
    const { authForm, setEmpty } = storeSignUp.getState();
    const { email, password, nickname, profileUrl } = authForm;

    setInitialized(false);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        // console.error("SignUp Error:", {
        //   message: error.message,
        //   status: error.status,
        //   code: error.code,
        //   name: error.name,
        // });
        throw error;
      }
      if (!data.user || !data.session) {
        throw new Error("회원가입 세션을 생성하지 못했습니다.");
      }

      const profile = await api.functions.v1.profile.PATCH({
        nickname,
        profile_image: profileUrl,
      });

      if (!profile) {
        throw new Error("프로필 생성에 실패했습니다.");
      }
      setUser(data.user);
      setProfile(profile);
      setEmpty();
    } catch (error) {
      await supabase.auth.signOut();
      throw error;
    } finally {
      setInitialized(true);
    }
  }, []);

  // 로그인 한 상태에서 비정상 접근(url 직접입력 등)으로 회원가입 시도시 프로필 페이지로 강제 이동
  useEffect(() => {
    if (user) {
      navigate(`/profile/${user.id}`, { replace: true });
    }
  }, [user, navigate]);

  return (
    <ManualRequestState fetchFunction={signUp} target="회원가입">
      {(_, _signUp) => (
        <AuthFormMenu
          formTargets={signUpFormTargets}
          req={{ 회원가입: _signUp }}
          targetStore={storeSignUp}
          name="SignUp"
        />
      )}
    </ManualRequestState>
  );
}

// const { data, error } = await supabase.auth.signUp({
//   email,
//   password,
//   options: {
//     data: {
//       nickname,
//     },
//   },
// });
