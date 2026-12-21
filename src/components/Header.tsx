import Link from "next/link";
import { navItems, site } from "@/lib/site";
import Logo from "./Logo";

// 모든 페이지 맨 위 메뉴. 메뉴 앞의 01·02 번호는 도면의 번호표 느낌을 낸 것이에요.
export default function Header() {
  const menu = navItems.filter((item) => !item.highlight);
  const apply = navItems.find((item) => item.highlight);
  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      {/* 맨 위 얇은 띠 (컴퓨터에서만) */}
      <div className="hidden border-b border-ink/15 md:block">
        <div className="label mx-auto flex h-8 max-w-7xl items-center justify-between px-6 text-ink/60">
          <span>Hanyang Univ. Nuclear Engineering — 3D Printing Club</span>
          <div className="flex gap-6">
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              원자력공학과 홈페이지 ↗
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              Instagram ↗
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between pl-6 md:h-[72px]">
        <div className="flex items-center">
          <Logo />
        </div>

        {/* 컴퓨터 화면용 메뉴 */}
        <nav className="hidden items-stretch md:flex">
          {menu.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 border-l border-ink/15 px-7 text-[16px] font-semibold hover:bg-ink hover:text-paper"
            >
              <span className="label text-ink/40">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
          {apply && (
            <Link
              href={apply.href}
              className="flex items-center gap-3 bg-ink px-8 text-[16px] font-bold text-paper hover:bg-signal hover:text-ink"
            >
              <span className="h-2.5 w-2.5 bg-signal" aria-hidden />
              {apply.label}
            </Link>
          )}
        </nav>

        {/* 휴대폰 화면용 메뉴 (누르면 열림) */}
        <details className="group md:hidden">
          <summary className="flex h-full cursor-pointer list-none items-center gap-2 border-l border-ink px-5 text-sm font-bold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">메뉴</span>
            <span className="hidden group-open:inline">닫기</span>
          </summary>
          <nav className="absolute inset-x-0 top-16 border-b border-ink bg-paper">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 border-t border-ink/15 px-6 py-4 text-lg font-bold ${
                  item.highlight ? "bg-ink text-paper" : ""
                }`}
              >
                <span className={`label ${item.highlight ? "text-signal" : "text-ink/40"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            ))}
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="label block border-t border-ink/15 px-6 py-4 text-ink/60">
              원자력공학과 홈페이지 ↗
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
