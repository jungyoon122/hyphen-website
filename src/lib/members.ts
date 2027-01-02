import { supplyUrl } from "./supply";

// 부원 전용 탭( /members )의 게시판 목록. 이름과 설명은 여기서 바꿔요.
// id 는 Supabase에 저장되는 이름이라 바꾸면 안 돼요. (supabase/02-member-posts.sql)
export const memberBoards = {
  welcome: { title: "신입생 안내", description: "새로 들어온 부원이 먼저 읽을 안내예요." },
  study: { title: "스터디 자료", description: "스터디에서 쓰는 자료를 모아 둬요." },
  meeting: { title: "정기모임 결과", description: "정기모임에서 한 일과 결과를 정리해요." },
  order: { title: "모의주문 주제", description: "모의주문 주제와 참고 자료를 올려요." },
} as const;

export type BoardId = keyof typeof memberBoards;

// 하위 메뉴 순서. ready: false 는 "준비 중"으로 보이고 눌리지 않아요.
export const memberMenu: { href: string; label: string; description: string; ready?: boolean }[] = [
  { href: "/members/welcome", label: memberBoards.welcome.title, description: memberBoards.welcome.description },
  { href: "/members/study", label: memberBoards.study.title, description: memberBoards.study.description },
  { href: "/members/supply", label: "물품 신청", description: "프로젝트에 필요한 물품을 신청해요.", ready: supplyUrl !== "" },
  { href: "/members/meeting", label: memberBoards.meeting.title, description: memberBoards.meeting.description },
  { href: "/members/order", label: memberBoards.order.title, description: memberBoards.order.description },
];

// 로그인한 뒤 돌아갈 주소. 다른 사이트로 보내는 데 쓰이지 않도록 부원 전용 페이지만 허락해요.
export function afterLogin() {
  const next = new URLSearchParams(window.location.search).get("next") ?? "";
  return /^\/members(\/[a-z]+)?$/.test(next) ? next : "/account";
}
