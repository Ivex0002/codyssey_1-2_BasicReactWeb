
-- Auth 사용자 생성 시 Profile 자동 생성 함수
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.profile (
        user_id,
        nickname,
        profile_image
    )
    VALUES (
        NEW.id,
        COALESCE(
            NULLIF(NEW.raw_user_meta_data ->> 'nickname', ''),
            NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''),
            'user'
        ),
        NULL
    );

    RETURN NEW;
END;
$$;

-- Auth 사용자 생성 이벤트에 Trigger 연결
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- 함수 직접 실행 권한 제한
REVOKE EXECUTE
ON FUNCTION public.handle_new_user()
FROM PUBLIC, anon, authenticated;