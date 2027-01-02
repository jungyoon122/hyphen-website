// ──────────────────────────────────────────────
// 사이트 전체에서 쓰는 글과 링크를 모아 둔 파일입니다.
// 동아리 정보가 바뀌면 이 파일만 고치면 모든 페이지에 반영돼요.
// "TODO"라고 적힌 곳은 아직 정해지지 않은 임시 값이에요.
// ──────────────────────────────────────────────

import { guides } from "./guides";
import { memberMenu } from "./members";

export const site = {
  name: "하이픈",
  nameEn: "HYPHEN",
  affiliation: "한양대학교 원자력공학과 3D 프린팅 동아리",

  // 대문 문구 (임시 문구 — 최종안 정해지면 바꾸기)
  // \n = 줄바꿈. 마지막 줄(하이픈)은 앞에 가로 막대가 붙어 따로 나와요
  heroTitle: "아이디어를 손에\n잡히는 형태로,\n하이픈",
  heroSubtitle:
    "처음이어도 괜찮아요.\n함께 3D 모델을 만들고 직접 출력해 봅니다.",

  // 숫자 강조 영역
  stats: [
    { value: "2026.08.31", label: "창립", en: "ESTABLISHED" },
    { value: "상시", label: "모집 중", en: "RECRUITING" },
    { value: "2", unit: "주마다", label: "정기 모델링", en: "REGULAR SESSION" },
  ],

  // 지원하기 버튼이 연결될 구글폼 주소. 여기만 바꾸면 구글폼을 여는 모든 버튼에 반영돼요.
  applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScStcFeNARxsCof8dM_fnzgXJBnoGq52EXqSFwxQ-jlCHIYrQ/viewform",

  // 한양대학교 원자력공학과 홈페이지
  deptUrl: "https://nuclear.hanyang.ac.kr/ko",

  // 인스타그램 주소
  instagramUrl: "https://www.instagram.com/hy_phen0831/",
  instagramHandle: "@hy_phen0831",

  // 연락처
  email: "hyphen0831@gmail.com",
};

// 상단 메뉴. 순서를 바꾸거나 이름을 고치려면 여기만 수정하세요.
// highlight: true 인 메뉴는 색을 달리해서 눈에 띄게 보여 줘요.
// members: true 인 메뉴는 부원 전용. 로그인하지 않고 누르면 로그인 안내 팝업이 떠요.
// children = 펼쳐지는 하위 메뉴. 주소 뒤의 #이름 은 그 페이지 안의 위치로 바로 가요.
// ready: false 인 하위 메뉴는 "준비 중"으로 보이고 눌리지 않아요.
export type NavItem = {
  href: string;
  label: string;
  en: string;
  highlight?: boolean;
  members?: boolean;
  children: { href: string; label: string; ready?: boolean }[];
};

export const navItems: NavItem[] = [
  {
    href: "/about",
    label: "소개",
    en: "About",
    children: [
      { href: "/about#name", label: "하이픈이라는 이름" },
      { href: "/about#goals", label: "동아리 목표" },
      { href: "/about#activity", label: "정기 활동" },
      { href: "/about#contact", label: "연락처" },
    ],
  },
  {
    href: "/projects",
    label: "활동",
    en: "Activity",
    children: [{ href: "/projects", label: "활동 갤러리" }],
  },
  {
    href: "/guide",
    label: "자료실",
    en: "Library",
    // 자료실 하위 메뉴는 src/lib/guides.ts 의 가이드 목록을 그대로 보여 줘요
    children: guides.map((g) => ({ href: `/guide/${g.slug}`, label: g.title, ready: g.ready })),
  },
  {
    href: "/notice",
    label: "게시판",
    en: "Board",
    children: [{ href: "/notice", label: "공지사항" }],
  },
  {
    href: "/members",
    label: "부원 전용",
    en: "Members",
    members: true,
    children: memberMenu, // 내용은 src/lib/members.ts
  },
  {
    href: "/join",
    label: "지원하기",
    en: "Join",
    highlight: true,
    children: [
      { href: "/join#learn", label: "하이픈에서 배우는 것" },
      { href: "/join#semester", label: "한 학기 활동 흐름" },
      { href: "/join#faq", label: "자주 묻는 질문" },
      { href: "/join#apply", label: "지원 폼" },
    ],
  },
];

// 게시판 글 (TODO: 지금은 화면을 보여 주기 위한 "예시 글"이에요.
//  2단계에서 운영자가 직접 쓰는 글로 바뀌면 이 목록은 지우면 돼요.)
export const sampleNotices = [
  { category: "모임", title: "[예시] 정기 모델링: 간단한 연필꽂이 만들기", date: "2026-12-18" },
  { category: "안내", title: "[예시] Fusion 360 학생 라이선스 미리 신청해 주세요", date: "2026-12-12" },
  { category: "모임", title: "[예시] 정기 모델링: 이름표 키링 만들기", date: "2026-12-04" },
  { category: "소식", title: "[예시] 첫 3D 프린팅 출력 결과 공유", date: "2026-11-20" },
  { category: "안내", title: "[예시] 동아리방 이용 안내", date: "2026-09-14" },
  { category: "소식", title: "[예시] 하이픈이 문을 열었습니다", date: "2026-08-31" },
];
