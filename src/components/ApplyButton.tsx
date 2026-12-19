import { site } from "@/lib/site";

// "지원하기" 버튼. 누르면 구글폼이 새 창으로 열립니다.
export default function ApplyButton({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a
      href={site.applyUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-3 px-7 py-3.5 font-semibold transition ${
        inverted ? "bg-white text-brand-dark hover:bg-gray-100" : "bg-brand text-white hover:bg-brand-dark"
      } ${className}`}
    >
      지원하기 <span aria-hidden>→</span>
    </a>
  );
}
