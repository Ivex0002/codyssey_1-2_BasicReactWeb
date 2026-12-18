ALTER TABLE public.board ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can update their own boards"
ON public.board
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);