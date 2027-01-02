"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";

// 로그인한 부원에게만 안쪽 내용을 보여 줘요.
// (화면만 가리는 것이 아니라, 글과 파일 자체도 Supabase 규칙이 지켜 줘요)
export default function MemberGate({ children }: { children: React.ReactNode }) {
  const { status } = useAuth();
  const query = `?next=${encodeURIComponent(usePathname())}`;

  if (status === "in") return children;
  if (status === "loading") return <p className="py-10 text-ink/60">확인하는 중이에요…</p>;
  if (status === "error")
    return <p className="py-10 font-semibold">회원 정보를 불러오지 못했어요. 새로고침해도 같으면 운영진에게 알려 주세요.</p>;
  return (
    <div className="border border-ink px-6 py-16 text-center">
      <p className="text-2xl font-extrabold">로그인이 필요한 기능입니다</p>
      <p className="mt-3 text-ink/70">부원이라면 로그인하거나 부원 코드로 가입해 주세요.</p>
      <div className="mt-8 flex justify-center gap-3 font-bold">
        <Link href={`/login${query}`} className="bg-brand px-8 py-3.5 text-white hover:bg-brand-dark">로그인</Link>
        <Link href={`/signup${query}`} className="border border-ink/30 px-8 py-3.5 hover:bg-ink hover:text-paper">부원 가입</Link>
      </div>
    </div>
  );
}
