import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthForm";
import SignupForm from "@/components/SignupForm";

// 부원 가입 ( /signup ) — 부원 코드가 있어야 가입돼요
export const metadata: Metadata = {
  title: "부원 가입",
  robots: { index: false, follow: false }, // 검색엔진(구글 등)에 이 화면이 나오지 않게
};

export default function Page() {
  return (
    <AuthShell en="Sign up" title="부원 가입">
      <SignupForm />
    </AuthShell>
  );
}
