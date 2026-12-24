import type { Profile } from "./Profile";

export interface EmailPassword {
    email: string;
    password: string;
}

export interface SignupFormData
    extends EmailPassword, Omit<Profile, "user_id"> {
}
