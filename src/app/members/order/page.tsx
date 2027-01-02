import type { Metadata } from "next";
import MemberBoardPage from "@/components/MemberBoardPage";
import { memberBoards } from "@/lib/members";

export const metadata: Metadata = { title: memberBoards.order.title };

export default function Page() {
  return <MemberBoardPage board="order" />;
}
