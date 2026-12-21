import { site } from "@/lib/site";

// "지원하기" 버튼. 누르면 구글폼이 새 창으로 열립니다.
// 사이트에서 주황색(signal)을 쓰는 몇 안 되는 곳이에요.
export default function ApplyButton({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a
      href={site.applyUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-6 px-7 py-4 font-bold transition ${
        inverted ? "bg-ink text-paper hover:bg-paper hover:text-ink" : "bg-signal text-ink hover:bg-ink hover:text-paper"
      } ${className}`}
    >
      지원하기 <span aria-hidden>→</span>
    </a>
  );
}
