import { create } from "zustand";
import type { AuthFormData } from "../components/form/AuthFormMenu";
import { persist } from "zustand/middleware";

export interface StoreAuth {
    authForm: AuthFormData;
    setAuthForm: (value: Partial<AuthFormData>) => void;
    setEmpty: () => void;
}

const EMPTY_VALUE: AuthFormData = {
    email: "",
    nickname: "",
    password: "",
    profileUrl: "",
};

// login은 일반, signup은 persist
export const storeAuth = create<StoreAuth>((set) => ({
    authForm: EMPTY_VALUE,
    setAuthForm: (value) =>
        set((state) => ({
            authForm: {
                ...state.authForm,
                ...value,
            },
        })),
    setEmpty: () => set({ authForm: EMPTY_VALUE }),
}));

export const storeSignUp = create<StoreAuth>()(
    persist(
        (set) => ({
            authForm: EMPTY_VALUE,
            setAuthForm: (value) =>
                set((state) => ({
                    authForm: {
                        ...state.authForm,
                        ...value,
                    },
                })),
            setEmpty: () => set({ authForm: EMPTY_VALUE }),
        }),
        {
            name: "signup_form",
            partialize: (state) => ({ authForm: state.authForm }),
        },
    ),
);
