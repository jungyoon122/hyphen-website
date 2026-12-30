import Link from "next/link";
import { site } from "@/lib/site";
import AuthLink from "./AuthLink";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import { DesktopNav, MobileNav } from "./NavMenu";
import ThemeToggle from "./ThemeToggle";

// 모든 페이지 맨 위. 펼쳐지는 메뉴는 NavMenu.tsx 에 있어요.
export default function Header() {
  // 버튼 길이를 똑같이 맞춰서, 글자가 바뀌어도 자리가 움직이지 않아요
  const util = "flex w-16 items-center justify-center border-l border-white/25 hover:bg-white/15";
  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      {/* 맨 위 남색 줄 (컴퓨터에서만. 휴대폰은 메뉴 안에 있어요) */}
      <div className="hidden bg-brand text-white md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-stretch justify-between px-6 text-sm font-medium">
          {/* 왼쪽: 바깥 사이트 링크 */}
          <div className="flex items-center gap-6">
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="hover:underline">
              한양대학교 원자력공학과 ↗
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:underline">
              Instagram ↗
            </a>
          </div>
          {/* 오른쪽: Home · 다크 모드 · English · 로그인 */}
          <div className="flex items-stretch">
            <Link href="/" className={util}>Home</Link>
            <ThemeToggle className={util} />
            <LanguageToggle className={util} />
            <AuthLink className="flex w-20 items-center justify-center bg-white font-bold text-brand-dark hover:bg-brand-light" />
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between pl-6">
        <div className="flex items-center">
          <Logo wordmark />
        </div>
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  );
}
