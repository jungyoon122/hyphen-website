"use client";

import Link from "next/link";
import { useAuth } from "./AuthProvider";

// 맨 위 줄의 로그인 버튼. 로그인하면 "내 정보"로 바뀌어요.
export default function AuthLink({ className = "", onSelect }: { className?: string; onSelect?: () => void }) {
  const { status } = useAuth();
  const signedIn = status === "in" || status === "error";
  return (
    <Link href={signedIn ? "/account" : "/login"} onClick={onSelect} className={className}>
      {signedIn ? "내 정보" : "로그인"}
    </Link>
  );
}
