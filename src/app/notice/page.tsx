import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "공지" };

// 공지 페이지 ( /notice ) — 2단계에서 운영자가 글을 쓸 수 있게 됩니다.
export default function NoticePage() {
  return (
    <>
      <PageHeader title="공지" description="모임 일정과 활동 소식을 알려 드려요." />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ComingSoon message="곧 모임 일정과 활동 소식이 올라올 예정이에요." />
      </div>
    </>
  );
}
