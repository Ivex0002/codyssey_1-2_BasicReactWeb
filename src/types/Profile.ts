export interface Profile {
  user_id: string;
  nickname: string;
  // email: string;
  // supabase 의 auth.users.email을 대신 사용
  profile_image: string | null;
  // created_at: string;
  // 위의 email과 같음
}
