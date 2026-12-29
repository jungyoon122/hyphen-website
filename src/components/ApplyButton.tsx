import Link from "next/link";
import { site } from "@/lib/site";

// "지원하기" 버튼. 누르면 구글폼이 새 창으로 열립니다.
// toJoinPage를 붙이면 구글폼 대신 지원하기 페이지( /join )로 갑니다. (메인 대문에서 사용)
export default function ApplyButton({
  className = "",
  inverted = false,
  toJoinPage = false,
}: {
  className?: string;
  inverted?: boolean;
  toJoinPage?: boolean;
}) {
  const style = `inline-flex items-center gap-6 px-7 py-4 font-bold transition ${
    inverted ? "bg-white text-brand-dark hover:bg-brand-light" : "bg-brand text-white hover:bg-brand-dark"
  } ${className}`;

  if (toJoinPage) {
    return (
      <Link href="/join" className={style}>
        지원하기 <span aria-hidden>→</span>
      </Link>
    );
  }
  return (
    <a
      href={site.applyUrl}
      target="_blank"
      rel="noreferrer"
      className={style}
    >
      지원하기 <span aria-hidden>→</span>
    </a>
  );
}
