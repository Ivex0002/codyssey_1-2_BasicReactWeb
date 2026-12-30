import { useCallback } from "react";
import {
  AuthFormMenu,
  type AuthFormData,
} from "../../components/form/AuthFormMenu";
import { ManualRequestState } from "../../components/common/RequestState";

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
  const signUp = useCallback(async () => {}, []);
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
