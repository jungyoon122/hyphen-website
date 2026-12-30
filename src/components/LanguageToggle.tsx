"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// 한국어 ↔ English 전환 버튼. 영어 페이지에서 누르면 원래 보던 한국어 페이지로 돌아가요.
export default function LanguageToggle({ className = "", onSelect }: { className?: string; onSelect?: () => void }) {
  const pathname = usePathname();
  const [koreanPage, setKoreanPage] = useState("/");
  const isEnglish = pathname === "/en";

  return (
    <Link
      href={isEnglish ? koreanPage : "/en"}
      lang={isEnglish ? "ko" : "en"}
      onClick={() => {
        if (!isEnglish) setKoreanPage(pathname);
        onSelect?.();
      }}
      className={className}
    >
      {isEnglish ? "한국어" : "English"}
    </Link>
  );
}
