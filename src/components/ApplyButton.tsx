import { site } from "@/lib/site";

// "지원하기" 버튼. 누르면 구글폼이 새 창으로 열립니다.
export default function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.applyUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-block rounded-full bg-accent px-7 py-3 font-bold text-brand-dark shadow-sm transition hover:brightness-95 ${className}`}
    >
      지원하기 →
    </a>
  );
}
