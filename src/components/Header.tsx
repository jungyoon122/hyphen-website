import Link from "next/link";
import { navItems, site } from "@/lib/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

// 모든 페이지 맨 위 메뉴. 메뉴 앞의 01·02 번호는 도면의 번호표 느낌을 낸 것이에요.
export default function Header() {
  const menu = navItems.filter((item) => !item.highlight);
  const apply = navItems.find((item) => item.highlight);
  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      {/* 맨 위 얇은 띠 (컴퓨터에서만) */}
      <div className="hidden border-b border-ink/15 md:block">
        <div className="label mx-auto flex h-8 max-w-7xl items-center justify-between px-6 text-ink/60">
          {/* 왼쪽: 바깥 사이트 링크 */}
          <div className="flex gap-6">
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              한양대학교 원자력공학과 ↗
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              Instagram ↗
            </a>
          </div>
          {/* 오른쪽: Home · 다크 모드 · English · 로그인 */}
          <div className="flex h-full items-stretch">
            {utilLinks.slice(0, 1).map((u) => (
              <Link key={u.href} href={u.href} className="flex items-center border-l border-ink/15 px-4 hover:text-ink">{u.label}</Link>
            ))}
            <ThemeToggle className="label flex items-center border-l border-ink/15 px-4 hover:text-ink" />
            {utilLinks.slice(1).map((u) => (
              <Link key={u.href} href={u.href} className="flex items-center border-l border-ink/15 px-4 last:border-r hover:text-ink">{u.label}</Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-stretch justify-between pl-6 md:h-[72px]">
        <div className="flex items-center">
          <Logo wordmark />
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
              target={apply.newTab ? "_blank" : undefined}
              rel={apply.newTab ? "noreferrer" : undefined}
              className="flex items-center gap-3 bg-brand px-8 text-[16px] font-bold text-white hover:bg-brand-dark"
            >
              <span className="h-2.5 w-2.5 bg-white" aria-hidden />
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
                target={item.newTab ? "_blank" : undefined}
                rel={item.newTab ? "noreferrer" : undefined}
                className={`flex items-center gap-3 border-t border-ink/15 px-6 py-4 text-lg font-bold ${
                  item.highlight ? "bg-brand text-white" : ""
                }`}
              >
                <span className={`label ${item.highlight ? "text-white/60" : "text-ink/40"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            ))}
            {/* Home · 다크 모드 · English · 로그인 (휴대폰) */}
            <div className="label grid grid-cols-4 border-t border-ink/15 text-center text-ink/70">
              <Link href="/" className="py-4">Home</Link>
              <ThemeToggle className="label border-l border-ink/15 py-4" />
              <Link href="/en" className="border-l border-ink/15 py-4">English</Link>
              <Link href="/login" className="border-l border-ink/15 py-4">로그인</Link>
            </div>
            <div className="label grid grid-cols-2 border-t border-ink/15 text-ink/60">
              <a href={site.deptUrl} target="_blank" rel="noreferrer" className="px-6 py-4">원자력공학과 ↗</a>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="border-l border-ink/15 px-6 py-4">Instagram ↗</a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}

// 오른쪽 맨 위 작은 메뉴 (다크 모드 버튼은 Home 다음에 따로 들어가요)
const utilLinks = [
  { href: "/", label: "Home" },
  { href: "/en", label: "English" },
  { href: "/login", label: "로그인" },
];
