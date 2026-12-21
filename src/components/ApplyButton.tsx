import Link from "next/link";
import { site } from "@/lib/site";

// "지원하기" 버튼. 신청서 주소(site.applyUrl)가 있으면 새 창으로 열고,
// 아직 없으면 지원하기 페이지의 안내 칸으로 이동해요.
export default function ApplyButton({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  const cls = `inline-flex items-center gap-6 px-7 py-4 font-bold transition ${
    inverted ? "bg-white text-brand-dark hover:bg-brand-light" : "bg-brand text-white hover:bg-brand-dark"
  } ${className}`;
  const body = (
    <>
      지원하기 <span aria-hidden>→</span>
    </>
  );
  return site.applyUrl ? (
    <a href={site.applyUrl} target="_blank" rel="noreferrer" className={cls}>{body}</a>
  ) : (
    <Link href="/join#apply" className={cls}>{body}</Link>
  );
}
