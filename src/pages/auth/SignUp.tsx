import { useCallback, useEffect } from "react";
import {
  AuthFormMenu,
  type AuthFormData,
} from "../../components/form/AuthFormMenu";
import { ManualRequestState } from "../../components/common/RequestState";
import { storeUser } from "../../store/storeUser";
import { useNavigate } from "react-router-dom";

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
    // 회원가입용 스토어 따로 제작 후 만들기
    // const {} = storeAuth
  }, []);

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
