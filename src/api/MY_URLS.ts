export const MY_URLS = {
  // SUPABASE_RESTFUL_URL: "https://karbpepfwsaakrzfjdah.supabase.co/rest/v1/",
  SUPABASE_ENDPOINT_URL: "https://karbpepfwsaakrzfjdah.supabase.co",
  PUBLISHABLE_URL: "sb_publishable_zpsyNsx4_bZv2vSNdixJxA_FAYVEUI5",
};

// --------------------------------------------------------------
// 테스트용

// 기본 v
// https://karbpepfwsaakrzfjdah.supabase.co
// --------------------------------------------------------------
// 보드

// 보드 목록 v
// https://karbpepfwsaakrzfjdah.supabase.co/functions/v1/board
// GET

// 보드 1개 v
// https://karbpepfwsaakrzfjdah.supabase.co/functions/v1/board
// GET

// params
// id:2

// 보드 생성
// https://karbpepfwsaakrzfjdah.supabase.co/functions/v1/board
// POST
// --------------------------------------------------------------
// 프로필

// 프로필 생성은 supabase 측 auth 와 연동됨

// 프로필 1개 확인 v
// https://karbpepfwsaakrzfjdah.supabase.co/functions/v1/profile
// GET

// params
// id : a306a05f-b51b-4e0f-9891-1f4f69b37ccd

// 프로필 1개 변경
// https://karbpepfwsaakrzfjdah.supabase.co/functions/v1/profile
// PATCH

// body
// {
//   "nickname" : "",
//   "profile_image" : ""
// }
// --------------------------------------------------------------
// 로그인 v
// https://karbpepfwsaakrzfjdah.supabase.co/auth/v1/token?grant_type=password
// POST

// header
// apikey: sb_publishable_zpsyNsx4_bZv2vSNdixJxA_FAYVEUI5
// Content-Type: application/json

// body
// {
//   "email": "test_user2@example.com",
//   "password": "~"
// }

// 로그아웃
// https://karbpepfwsaakrzfjdah.supabase.co/auth/v1/logout
// POST

// header
// Access Token

// 회원가입
// https://karbpepfwsaakrzfjdah.supabase.co/auth/v1/signup
// POST

// body
// {
//   "email": "test_user2@example.com",
//   "password": "~"
// }

// 회원탈퇴
// --------------------------------------------------------------
