"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, site, type NavItem } from "@/lib/site";
import AuthLink from "./AuthLink";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

// 상단 메뉴 (하위 메뉴가 아래로 펼쳐져요). 메뉴 내용은 src/lib/site.ts 의 navItems 에서 바꿔요.

// ───────── 컴퓨터 화면: 마우스를 올리면 하위 메뉴가 펼쳐져요 ─────────
export function DesktopNav() {
  const [open, setOpen] = useState<string | null>(null);
  const close = () => setOpen(null);

  return (
    <nav className="hidden md:block" onKeyDown={(e) => e.key === "Escape" && close()}>
      <ul className="flex h-full items-stretch">
        {navItems.map((item) => {
          const isOpen = open === item.href;
          return (
            <li
              key={item.href}
              className="relative flex"
              onMouseEnter={() => setOpen(item.href)}
              onMouseLeave={close}
              onFocus={() => setOpen(item.href)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
            >
              <Link
                href={item.href}
                onClick={close}
                className={`flex items-center gap-3 px-5 text-[17px] font-bold lg:px-8 ${
                  item.highlight
                    ? "bg-brand text-white hover:bg-brand-dark"
                    : `border-l border-ink/15 ${isOpen ? "bg-ink text-paper" : ""}`
                }`}
              >
                {item.highlight && <span className="h-2.5 w-2.5 bg-white" aria-hidden />}
                {item.label}
              </Link>
              {isOpen && (
                <div
                  className={`absolute top-full w-60 border border-t-4 border-ink border-t-accent bg-paper pb-2 ${
                    item.highlight ? "right-0" : "left-0"
                  }`}
                >
                  <p className="label px-5 pb-2 pt-4 font-semibold text-accent">{item.en}</p>
                  <SubLinks item={item} onSelect={close} className="px-5 py-3" />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// ───────── 휴대폰 화면: "메뉴"를 누르고, ＋ 를 누르면 하위 메뉴가 펼쳐져요 ─────────
export function MobileNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  function closeAll() {
    setMenuOpen(false);
    setOpen(null);
  }

  const utilStyle = "flex items-center justify-center border-l border-white/25 py-4 first:border-l-0";
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={menuOpen}
        onClick={() => (menuOpen ? closeAll() : setMenuOpen(true))}
        className="h-full border-l border-ink px-5 text-sm font-bold"
      >
        {menuOpen ? "닫기" : "메뉴"}
      </button>
      {menuOpen && (
        <nav className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink bg-paper">
          {navItems.map((item) => {
            const isOpen = open === item.href;
            return (
              <div key={item.href} className="border-t border-ink/15">
                <div className={`flex text-lg font-bold ${item.highlight ? "bg-brand text-white" : ""}`}>
                  <Link href={item.href} onClick={closeAll} className="flex-1 px-6 py-4">
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${item.label} 하위 메뉴 ${isOpen ? "접기" : "펼치기"}`}
                    onClick={() => setOpen(isOpen ? null : item.href)}
                    className={`w-16 border-l text-2xl font-normal ${item.highlight ? "border-white/25" : "border-ink/15"}`}
                  >
                    {isOpen ? "−" : "+"}
                  </button>
                </div>
                {isOpen && (
                  <div className="border-t border-ink/15 bg-paper-dark py-2">
                    <SubLinks item={item} onSelect={closeAll} className="px-9 py-3" />
                  </div>
                )}
              </div>
            );
          })}
          {/* Home · 다크 모드 · English · 로그인 */}
          <div className="grid grid-cols-4 bg-brand-dark text-sm font-semibold text-white">
            <Link href="/" onClick={closeAll} className={utilStyle}>Home</Link>
            <ThemeToggle className={utilStyle} />
            <LanguageToggle onSelect={closeAll} className={utilStyle} />
            <AuthLink onSelect={closeAll} className={utilStyle} />
          </div>
          <div className="grid grid-cols-2 text-sm font-medium text-ink/80">
            <a href={site.deptUrl} target="_blank" rel="noreferrer" className="px-6 py-4">원자력공학과 ↗</a>
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="border-l border-ink/15 px-6 py-4">Instagram ↗</a>
          </div>
        </nav>
      )}
    </div>
  );
}

function SubLinks({ item, onSelect, className }: { item: NavItem; onSelect: () => void; className: string }) {
  return (
    <ul>
      {item.children.map((sub) => (
        <li key={sub.label}>
          {sub.ready === false ? (
            <span className={`flex justify-between text-ink/45 ${className}`}>
              {sub.label} <span className="text-sm">준비 중</span>
            </span>
          ) : (
            <Link href={sub.href} onClick={onSelect} className={`block font-semibold hover:bg-ink hover:text-paper ${className}`}>
              {sub.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
