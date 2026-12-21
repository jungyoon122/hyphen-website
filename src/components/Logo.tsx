import Link from "next/link";
import { site } from "@/lib/site";

// 상단·하단의 로고. 원형 로고 옆에 읽기 쉬운 글자(하이픈 / HYPHEN)를 항상 붙여서
// 로고 글자가 잘 안 읽혀도 이름을 바로 알 수 있게 했어요.
export default function Logo({ light = false }: { light?: boolean }) {
  const src = light ? "/images/hyphen-logo-circle-white.png" : "/images/hyphen-logo-circle-black.png";
  // 다크 모드에서는 검정 로고를 흰색으로 뒤집어 보여 줘요
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} 메인으로`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className={`h-10 w-10 md:h-11 md:w-11 ${light ? "" : "dark:invert"}`} />
      <span className="leading-none">
        <span className="block text-[19px] font-extrabold tracking-tight">{site.name}</span>
        <span className={`label mt-1 block !text-[10px] !tracking-[0.3em] ${light ? "text-white/50" : "text-ink/50"}`}>
          {site.nameEn}
        </span>
      </span>
    </Link>
  );
}
