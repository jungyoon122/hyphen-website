import Link from "next/link";
import { navItems, site } from "@/lib/site";
import Logo from "./Logo";

// 모든 페이지 맨 위에 보이는 메뉴입니다.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* 맨 위 얇은 띠 */}
      <div className="hidden bg-brand-dark text-xs text-gray-300 md:block">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-5">
          <span>{site.affiliation}</span>
          <div className="flex gap-5">
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              한양대학교 원자력공학과 ↗
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              Instagram ↗
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-gray-300">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
          <Logo />

          {/* 컴퓨터 화면용 메뉴 */}
          <nav className="hidden h-full md:flex">
            {navItems.map((item) => (
              item.highlight ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="ml-4 flex items-center self-center bg-brand px-6 py-3 text-[16px] font-semibold text-white hover:bg-brand-dark"
                >
                  {item.label}
                </Link>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex h-full items-center border-b-2 border-transparent px-6 text-[17px] font-semibold text-gray-800 hover:border-brand hover:text-brand"
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* 휴대폰 화면용 메뉴 (버튼을 누르면 열림) */}
          <details className="group md:hidden">
            <summary className="flex h-10 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-brand [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">메뉴</span>
              <span className="hidden group-open:inline">닫기</span>
              <span className="flex w-5 flex-col gap-1">
                <span className="h-0.5 bg-brand" />
                <span className="h-0.5 bg-brand" />
                <span className="h-0.5 bg-brand" />
              </span>
            </summary>
            <nav className="absolute inset-x-0 top-16 border-b border-gray-300 bg-white">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block border-t border-gray-200 px-5 py-4 font-semibold ${
                    item.highlight ? "bg-brand text-white" : "text-gray-800"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
