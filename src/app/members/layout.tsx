import type { Metadata } from "next";

// 부원 전용 페이지는 모두 검색엔진(구글 등)에 나오지 않게 해요
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function MembersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
