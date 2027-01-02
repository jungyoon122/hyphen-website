import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Supabase(회원 정보·글을 보관하는 곳) 연결.
// 아래 두 값은 원래 웹사이트에 공개되는 값이라 코드에 있어도 괜찮아요.
// 누가 무엇을 볼 수 있는지는 supabase/ 폴더의 SQL 규칙이 지켜 줘요.
// ※ sb_secret_… 이나 service_role 키, 데이터베이스 비밀번호는 절대 여기에 넣지 마세요.
const SUPABASE_URL = "https://jzhvhuqsumzijlagzkpt.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_q0yZlylc-FvnUSFCewwlCg_RdQX0rwp";

let client: SupabaseClient | null = null;

// 브라우저에서만 불러 쓰세요. (로그인 상태가 브라우저에 저장돼요)
export function getSupabase() {
  client ??= createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return client;
}
