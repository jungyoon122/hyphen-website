import type { Metadata } from "next";
import MemberBoardPage from "@/components/MemberBoardPage";
import { memberBoards } from "@/lib/members";

export const metadata: Metadata = { title: memberBoards.welcome.title };

export default function Page() {
  return <MemberBoardPage board="welcome" />;
}
