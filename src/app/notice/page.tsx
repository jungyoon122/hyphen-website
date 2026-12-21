import type { Metadata } from "next";
import NoticeList from "@/components/NoticeList";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "게시판" };

// 게시판 페이지 ( /notice ) — 지금은 미리 넣어 둔 글, 2단계에서 운영자가 글을 쓸 수 있게 됩니다.
export default function NoticePage() {
  return (
    <>
      <PageHeader title="게시판" description="모임 일정과 활동 소식을 알려 드려요." />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="border-t border-ink">
          <NoticeList />
        </div>
        <p className="mt-6 text-sm text-ink/60">글 내용은 인스타그램 게시물을 바탕으로 정리했어요. 운영진 로그인 기능이 생기면 여기에 직접 글을 쓸 수 있어요.</p>
      </div>
    </>
  );
}
