import Link from "next/link";
import { navItems, site } from "@/lib/site";
import Logo from "./Logo";

// 모든 페이지 맨 아래에 보이는 영역입니다. (운영자 로그인 링크는 일부러 넣지 않아요)
export default function Footer() {
  return (
    <footer className="mt-auto bg-[#1c1f24] text-sm text-gray-400">
      <div className="border-b border-white/10">
        <nav className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-5 py-4">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-gray-300 hover:text-white">
              {item.label}
            </Link>
          ))}
          <a href={site.deptUrl} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white sm:ml-auto">
            한양대학교 원자력공학과 홈페이지 ↗
          </a>
        </nav>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 md:flex-row md:justify-between">
        <Logo light />
        <div className="space-y-1 md:text-right">
          <p>{site.affiliation}</p>
          <p>활동 장소 {site.place}</p>
          <p>
            이메일 {site.email} · 인스타그램{" "}
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
              {site.instagramHandle}
            </a>
          </p>
          <p className="pt-2 text-xs text-gray-500">Copyright © {site.nameEn}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
