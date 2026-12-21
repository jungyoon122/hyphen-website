import { site } from "@/lib/site";

// "지원하기" 버튼. 누르면 구글폼이 새 창으로 열립니다.
export default function ApplyButton({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a
      href={site.applyUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-6 px-7 py-4 font-bold transition ${
        inverted ? "bg-white text-brand-dark hover:bg-brand-light" : "bg-brand text-white hover:bg-brand-dark"
      } ${className}`}
    >
      지원하기 <span aria-hidden>→</span>
    </a>
  );
}
