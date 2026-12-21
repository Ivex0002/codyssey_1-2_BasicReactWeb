ALTER TABLE public.board ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read boards"
ON public.board
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Authenticated users can insert boards"
ON public.board
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Authenticated users can update their own boards"
ON public.board
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can delete their own boards"
ON public.board
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);
