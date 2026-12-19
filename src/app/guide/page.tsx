import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { guides } from "@/lib/guides";

export const metadata: Metadata = { title: "가이드" };

// 가이드 목록 페이지 ( /guide ). 가이드 추가 방법은 src/lib/guides.ts 참고.
export default function GuidePage() {
  return (
    <>
      <PageHeader title="가이드" description="하이픈 활동에 필요한 프로그램과 장비 사용법을 모았어요." />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) =>
          guide.ready ? (
            <Link
              key={guide.slug}
              href={`/guide/${guide.slug}`}
              className="rounded-2xl p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xl font-bold text-brand">{guide.title}</p>
              <p className="mt-2 text-gray-600">{guide.description}</p>
              <p className="mt-4 text-sm font-bold text-accent">읽어 보기 →</p>
            </Link>
          ) : (
            <div key={guide.slug} className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200">
              <p className="text-xl font-bold text-gray-400">{guide.title}</p>
              <p className="mt-2 text-gray-400">{guide.description}</p>
              <p className="mt-4 text-sm font-bold text-gray-400">준비 중</p>
            </div>
          ),
        )}
      </div>
    </>
  );
}
