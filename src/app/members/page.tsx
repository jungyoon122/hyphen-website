import type { Metadata } from "next";
import MemberGate from "@/components/MemberGate";
import MemberHome from "@/components/MemberHome";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "부원 전용" };

// 부원 전용 첫 화면 ( /members )
export default function MembersPage() {
  return (
    <>
      <PageHeader title="부원 전용" description="하이픈 부원만 볼 수 있는 안내와 자료예요." />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <MemberGate>
          <MemberHome />
        </MemberGate>
      </div>
    </>
  );
}
