import type { Metadata } from "next";
import { AuthShell } from "@/components/AuthForm";
import AccountPanel from "@/components/AccountPanel";

// 내 정보 ( /account ) — 비밀번호 바꾸기, 로그아웃
export const metadata: Metadata = {
  title: "내 정보",
  robots: { index: false, follow: false }, // 검색엔진(구글 등)에 이 화면이 나오지 않게
};

export default function Page() {
  return (
    <AuthShell en="Account" title="내 정보">
      <AccountPanel />
    </AuthShell>
  );
}
