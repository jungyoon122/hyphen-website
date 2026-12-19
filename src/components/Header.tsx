import Link from "next/link";
import { navItems, site } from "@/lib/site";

// 모든 페이지 맨 위에 보이는 메뉴입니다.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-xl font-extrabold text-brand">{site.name}</span>
          <span className="text-xs font-semibold tracking-widest text-gray-400">
            {site.nameEn}
          </span>
        </Link>

        {/* 컴퓨터 화면용 메뉴 */}
        <nav className="hidden gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-gray-700 hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 휴대폰 화면용 메뉴 (☰ 버튼을 누르면 열림) */}
        <details className="group relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md text-2xl text-brand hover:bg-brand-light [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden" aria-label="메뉴 열기">☰</span>
            <span className="hidden group-open:inline" aria-label="메뉴 닫기">✕</span>
          </summary>
          <nav className="absolute right-0 mt-2 w-44 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-3 font-medium text-gray-700 hover:bg-brand-light"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
