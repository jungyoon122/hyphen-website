// ──────────────────────────────────────────────
// 사이트 전체에서 쓰는 글과 링크를 모아 둔 파일입니다.
// 동아리 정보가 바뀌면 이 파일만 고치면 모든 페이지에 반영돼요.
// "TODO"라고 적힌 곳은 아직 정해지지 않은 임시 값이에요.
// ──────────────────────────────────────────────

export const site = {
  name: "하이픈",
  nameEn: "HYPHEN",
  affiliation: "한양대학교 원자력공학과 3D 프린팅 동아리",

  // 대문 문구 (임시 문구 — 최종안 정해지면 바꾸기)
  heroTitle: "아이디어를 손에 잡히는 형태로,\n하이픈",
  heroSubtitle:
    "처음이어도 괜찮아요. 2주에 한 번, 함께 3D 모델을 만들고 직접 출력해 봅니다.",

  // 숫자 강조 영역
  stats: [
    { value: "2026.08.31", label: "창립", en: "ESTABLISHED" },
    { value: "상시", label: "모집 중", en: "RECRUITING" },
    { value: "2", unit: "주마다", label: "정기 모델링", en: "REGULAR SESSION" },
  ],

  // 지원하기 버튼이 연결될 구글폼 주소. 여기만 바꾸면 모든 지원하기 버튼에 반영돼요.
  applyUrl: "https://docs.google.com/forms/d/e/1FAIpQLScStcFeNARxsCof8dM_fnzgXJBnoGq52EXqSFwxQ-jlCHIYrQ/viewform",

  // 한양대학교 원자력공학과 홈페이지
  deptUrl: "https://nuclear.hanyang.ac.kr/ko",

  // 인스타그램 주소
  instagramUrl: "https://www.instagram.com/hy_phen0831/",
  instagramHandle: "@hy_phen0831",

  // 연락처, 활동 장소 (TODO)
  email: "hyphen@example.com (임시)",
  place: "한양대학교 서울캠퍼스 (정확한 장소 추가 예정)",
};

// 상단 메뉴. 순서를 바꾸거나 이름을 고치려면 여기만 수정하세요.
// highlight: true 인 메뉴는 색을 달리해서 눈에 띄게 보여 줘요.
// newTab: true 인 메뉴는 새 창으로 열려요. (지원하기 → 구글폼)
export const navItems = [
  { href: "/about", label: "소개" },
  { href: "/projects", label: "활동" },
  { href: "/guide", label: "자료실" },
  { href: "/notice", label: "게시판" },
  { href: site.applyUrl, label: "지원하기", highlight: true, newTab: true },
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
