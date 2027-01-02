import { Suspense } from "react";
import { memberBoards, type BoardId } from "@/lib/members";
import MemberBoard from "./MemberBoard";
import MemberGate from "./MemberGate";
import PageHeader from "./PageHeader";

// 부원 전용 게시판 페이지의 공통 틀
export default function MemberBoardPage({ board }: { board: BoardId }) {
  return (
    <>
      <PageHeader title={memberBoards[board].title} description={memberBoards[board].description} parent={{ href: "/members", label: "Members" }} />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <MemberGate>
          <Suspense>
            <MemberBoard board={board} />
          </Suspense>
        </MemberGate>
      </div>
    </>
  );
}
