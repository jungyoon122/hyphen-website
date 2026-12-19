import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { guides } from "@/lib/guides";

export const metadata: Metadata = { title: "가이드" };

// 가이드 목록 페이지 ( /guide ). 가이드 추가 방법은 src/lib/guides.ts 참고.
export default function GuidePage() {
  return (
    <>
      <PageHeader title="가이드" description="하이픈 활동에 필요한 프로그램과 장비 사용법을 모았습니다." />
      <div className="mx-auto max-w-6xl px-5 py-16">
        <ul className="border-t-2 border-gray-900">
          {guides.map((guide, i) => {
            const body = (
              <>
                <span className="w-10 text-lg font-bold text-gray-300">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className={`block text-lg font-bold ${guide.ready ? "text-gray-900" : "text-gray-400"}`}>
                    {guide.title}
                  </span>
                  <span className="mt-1 block text-gray-500">{guide.description}</span>
                </span>
                <span className={`text-sm ${guide.ready ? "font-semibold text-brand" : "text-gray-400"}`}>
                  {guide.ready ? "보기 →" : "준비 중"}
                </span>
              </>
            );
            return (
              <li key={guide.slug} className="border-b border-gray-200">
                {guide.ready ? (
                  <Link href={`/guide/${guide.slug}`} className="flex items-center gap-4 px-2 py-6 hover:bg-brand-light">
                    {body}
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 px-2 py-6">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
