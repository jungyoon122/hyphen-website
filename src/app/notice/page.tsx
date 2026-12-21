import type { Metadata } from "next";
import NoticeList from "@/components/NoticeList";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "게시판" };

// 게시판 페이지 ( /notice ) — 지금은 예시 글, 2단계에서 운영자가 글을 쓸 수 있게 됩니다.
export default function NoticePage() {
  return (
    <>
      <PageHeader title="게시판" description="모임 일정과 활동 소식을 알려 드려요." />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="border-t-2 border-gray-900">
          <NoticeList />
        </div>
        <p className="mt-6 text-sm text-gray-500">지금 보이는 글은 화면 구성을 위한 예시입니다.</p>
      </div>
    </>
  );
}
