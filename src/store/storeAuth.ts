import { create } from "zustand";
import type { AuthFormData } from "../components/form/AuthFormMenu";

interface StoreAuth {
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
