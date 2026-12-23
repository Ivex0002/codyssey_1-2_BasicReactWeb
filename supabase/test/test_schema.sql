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

-- supabase 관련 명령어

-- 상태 확인
-- npx supabase status

-- 로그인
-- npx supabase login

-- 프로젝트 리스트
-- npx supabase projects list

-- 프로젝트 연결
-- npx supabase link --project-ref 프로젝트_REFERENCE_ID 
-- npx supabase link --project-ref karbpepfwsaakrzfjdah
-- 프로젝트_REFERENCE_ID 는 supabase 웹에서 프로젝트 url의 
-- https://supabase.com/dashboard/project/여기 에 해당함

-- 원격 db migration <=> 로컬 migration 비교 확인
-- npx supabase migration list --remote
-- "--remote" 옵션이 없다면 원격이 아니라 로컬 확인

-- 로컬 migration 업로드
-- npx supabase db push --remote
-- npx supabase db push --dry-run --remote
-- 마찬가지로 "--remote" 옵션이 없다면 로컬 db에 push 됨

-- 로컬 supabase/functions 전체 업로드
-- npx supabase functions deploy

-- 로컬 supabase/functions/board 만 업로드
-- npx supabase functions deploy board

-- migration 파일 생성 명령어
-- npx supabase migration new file_name
-- npx supabase migration new create_profile

-- Edge Function 생성
-- npx supabase functions new file_name
-- npx supabase functions new profile

-----------------------------------------------------------------

-- api 테스트용 웹
-- https://hoppscotch.io/