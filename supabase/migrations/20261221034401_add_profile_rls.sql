ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read profile"
ON public.profile
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated users can update profile"
ON public.profile
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);