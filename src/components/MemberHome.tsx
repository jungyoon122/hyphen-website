import Link from "next/link";
import { memberMenu } from "@/lib/members";

// 부원 전용 첫 화면: 하위 페이지 목록
export default function MemberHome() {
  return (
    <ul className="border-t border-ink">
      {memberMenu.map((m) => {
        const row = "flex flex-col gap-1 border-b border-ink/15 px-2 py-6 sm:flex-row sm:items-baseline sm:gap-8";
        const text = (
          <>
            <span className="w-44 shrink-0 text-xl font-extrabold">{m.label}</span>
            <span className="flex-1 text-ink/70">{m.description}</span>
          </>
        );
        return (
          <li key={m.href}>
            {m.ready === false ? (
              <div className={`${row} opacity-60`}>{text}<span className="text-sm font-semibold">준비 중</span></div>
            ) : (
              <Link href={m.href} className={`${row} hover:bg-paper-dark`}>{text}<span aria-hidden className="hidden sm:block">→</span></Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
