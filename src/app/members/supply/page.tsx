import type { Metadata } from "next";
import { Suspense } from "react";
import MemberGate from "@/components/MemberGate";
import PageHeader from "@/components/PageHeader";
import SupplyPanel from "@/components/SupplyPanel";

export const metadata: Metadata = { title: "물품 신청" };

// 물품 신청 ( /members/supply ) — 신청 내용은 구글 시트에 저장돼요
export default function SupplyPage() {
  return (
    <>
      <PageHeader title="물품 신청" description="프로젝트에 필요한 재료와 부품 구매를 신청해요. 운영진이 검토한 뒤 승인 여부를 알려 드려요." parent={{ href: "/members", label: "Members" }} />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <MemberGate>
          <Suspense>
            <SupplyPanel />
          </Suspense>
        </MemberGate>
      </div>
    </>
  );
}
