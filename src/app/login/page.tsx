import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthForm";
import LoginForm from "@/components/LoginForm";

// 로그인 ( /login ) — 부원과 운영자가 같이 써요
export const metadata: Metadata = {
  title: "로그인",
  robots: { index: false, follow: false }, // 검색엔진(구글 등)에 이 화면이 나오지 않게
};

export default function Page() {
  return (
    <AuthShell en="Login" title="로그인">
      <LoginForm />
    </AuthShell>
  );
}
