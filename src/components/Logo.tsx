import Link from "next/link";
import { site } from "@/lib/site";

// 임시 로고입니다. 실제 로고 이미지가 생기면 이 파일만 바꾸면 돼요.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className={`h-[3px] w-6 ${light ? "bg-white" : "bg-brand"}`} />
      <span className="leading-tight">
        <span className={`block text-lg font-bold ${light ? "text-white" : "text-brand-dark"}`}>
          {site.name}
        </span>
        <span className={`block text-[10px] font-semibold tracking-[0.25em] ${light ? "text-gray-400" : "text-gray-500"}`}>
          {site.nameEn}
        </span>
      </span>
    </Link>
  );
}
