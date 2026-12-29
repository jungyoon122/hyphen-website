import Link from "next/link";
import { navItems, site } from "@/lib/site";
import Logo from "./Logo";

// 모든 페이지 맨 아래. (운영자 로그인 링크는 일부러 넣지 않아요)
export default function Footer() {
  return (
    <footer className="mt-auto bg-[#1c1f24] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{site.affiliation}</p>
        </div>
        <div>
          <p className="label text-white/40">Menu</p>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                {/* 맨 아래 메뉴의 지원하기는 구글폼을 바로 열어요 */}
                {item.highlight ? (
                  <a href={site.applyUrl} target="_blank" rel="noreferrer" className="hover:text-white/70">{item.label}</a>
                ) : (
                  <Link href={item.href} className="hover:text-white/70">{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label text-white/40">Links</p>
          <ul className="mt-4 space-y-2">
            <li><a href={site.deptUrl} target="_blank" rel="noreferrer" className="hover:text-white/70">원자력공학과 홈페이지 ↗</a></li>
            <li><a href={site.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white/70">인스타그램 ↗</a></li>
            <li><Link href="/guide/fusion-360" className="hover:text-white/70">Fusion 360 가이드</Link></li>
          </ul>
        </div>
        <div>
          <p className="label text-white/40">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{site.place}</li>
            <li>{site.email}</li>
            <li>{site.instagramHandle}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="label mx-auto flex max-w-7xl justify-between px-6 py-4 text-white/40">
          <span>© {site.nameEn}</span>
          <span>Est. 2026.08.31</span>
        </div>
      </div>
    </footer>
  );
}
