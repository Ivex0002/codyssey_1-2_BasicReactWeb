import { createClient } from "@supabase/supabase-js";
import { MY_URLS } from "@myurls";

// 인증이 필요 없는 get 등의 함수에 쓸 임시 클라이언트
export const supabase_public = createClient(
  MY_URLS.SUPABASE_ENDPOINT_URL,
  MY_URLS.PUBLISHABLE_URL,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  },
);

// jwt 토큰을 서버쪽 클라이언트에서 직접 제어할 필요 없음
// 현 프로젝트에선 사용자/관리자 클라이언트를 직접 나누지 않음
// >>> import { withSupabase } from "npm:@supabase/server@1"; 으로 대체

// supabase/ >> npx supabase 의 타겟
// supabase/functions/ >> npx supabase functions 의 타겟
// supabase/functions/_shared >> supabase/functions 내부에서 사용 가능한 디렉토리 공용 파일(클라이언트, 타입, 유틸함수 등)
// supabase/functions/{함수명} >> 각각의 함수 디렉토리
// functions/_shared, functions/{함수명} 만 supabase 에서 자동으로 파싱
// 나머지는 개발자 자유
