CREATE TABLE public.profile (
    user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nickname varchar(255) NOT NULL,
    profile_image text
);