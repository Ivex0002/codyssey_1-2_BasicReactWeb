import { Link, useNavigate } from "react-router-dom";
import type { StoreAuth } from "../../store/storeAuth";
import type { FormMenu } from "../../types/FormMenu";
import type { StoreApi, UseBoundStore } from "zustand";
import { useState } from "react";
import { PageNameHeader } from "../common/pageNameHeader";

type AuthFormName = keyof typeof authFormMenu;

const authFormMenu = {
  email: {
    validate: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: "올바른 이메일 형식이 아닙니다.",
    type: "email",
    placeholder: "이메일을 입력하세요.",
  },
  password: {
    validate: (value: string) => value.length >= 8,
    message: "비밀번호는 8자 이상이어야 합니다.",
    type: "password",
    placeholder: "비밀번호를 입력하세요.",
  },
  nickname: {
    validate: (value: string) => value.length >= 2 && value.length <= 12,
    message: "닉네임은 2글자 이상, 12글자 이하여야 합니다.",
    type: "text",
    placeholder: "닉네임을 입력하세요.",
  },
  profileUrl: {
    validate: (value: string) => value.length >= 2,
    message: "프로필 이미지 주소는 2글자 이상이어야 합니다.",
    type: "text",
    placeholder: "프로필 이미지 주소를 입력하세요.",
  },
} satisfies FormMenu;

interface AuthFormMenuProps<T extends AuthFormName> {
  formTargets: T[];
  req: Record<string, (formData: Partial<AuthFormData>) => void>;
  linkTo?: Record<string, string>;
  targetStore: UseBoundStore<StoreApi<StoreAuth>>;
  name: string;
}

export type AuthFormData = Record<AuthFormName, string>;

export function AuthFormMenu<T extends AuthFormName>({
  formTargets,
  req,
  linkTo,
  targetStore,
  name,
}: AuthFormMenuProps<T>) {
  const { authForm, setAuthForm, setEmpty } = targetStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const nav = useNavigate();

  const isValid = formTargets.every((key) =>
    authFormMenu[key].validate(authForm[key]),
  );

  function handleSubmit(action: (formData: Record<T, string>) => void) {
    // console.log("handleSubmit");
    setIsSubmitted(true);

    if (!isValid) return;

    const formData = Object.fromEntries(
      formTargets.map((key) => [key, authForm[key]]),
    ) as Record<T, string>;

    action(formData);
  }

  function handleBack() {
    setEmpty();
    nav(-1);
  }

  return (
    <>
      <PageNameHeader name={name} />
      <div className="flex flex-col gap-4 items-center">
        {formTargets.map((key) => {
          const { validate, message, type, placeholder } = authFormMenu[key];
          const value = authForm[key];

          return (
            <div key={key} className="flex flex-col gap-1.5 w-full">
              <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => setAuthForm({ [key]: e.target.value })}
                className="rounded-xl border w-full border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />

              {value && !validate(value) && (
                <p className="text-xs text-red-500">{message}</p>
              )}
              {isSubmitted && value === "" && (
                <p className="text-xs text-red-500">{message}</p>
              )}
            </div>
          );
        })}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
          {Object.entries(req).map(([key, action]) => (
            <button
              key={key}
              type="button"
              // disabled={!isValid}
              className="auth-button"
              onClick={() => handleSubmit(action)}
            >
              {key}
            </button>
          ))}
          {linkTo &&
            Object.entries(linkTo).map(([key, value]) => (
              <Link key={key} className="auth-button" to={value}>
                {key}
              </Link>
            ))}
          <button
            className="auth-button hover:border-red-600"
            onClick={() => handleBack()}
          >
            뒤로가기
          </button>
        </div>
      </div>
    </>
  );
}
