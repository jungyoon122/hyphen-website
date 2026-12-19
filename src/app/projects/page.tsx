import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "프로젝트" };

// 프로젝트 페이지 ( /projects ) — 2단계에서 운영자가 작품을 올릴 수 있게 됩니다.
export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="프로젝트" description="하이픈 부원들이 직접 만든 작품을 소개해요." />
      <div className="mx-auto max-w-6xl px-5 py-14">
        <ComingSoon message="첫 작품이 완성되면 이곳에 사진과 함께 올라올 거예요." />
      </div>
    </>
  );
}
