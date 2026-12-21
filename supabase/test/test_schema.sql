-- 자동완성 되는지 테스트

-- SELECT b. FROM board as b

-- SELECT
--     u.
-- FROM auth.users AS u;

-- CREATE TABLE public.test_reference (
--     user_id uuid REFERENCES auth.users(something)
-- );
-- nickeolofsson.sqllens-vscode 에서 외래 키 반영이 안됨
-- auth.users(something) 에서 "something"은 없는 속성이나 린트가 뜨지 않음

-----------------------------------------------------------------

-- 파일 생성 명령어
-- npx supabase migration new file_name
-- npx supabase migration new create_profile