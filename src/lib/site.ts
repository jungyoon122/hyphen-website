// ──────────────────────────────────────────────
// 사이트 전체에서 쓰는 글과 링크를 모아 둔 파일입니다.
// 동아리 정보가 바뀌면 이 파일만 고치면 모든 페이지에 반영돼요.
// "TODO"라고 적힌 곳은 아직 정해지지 않은 임시 값이에요.
// ──────────────────────────────────────────────

export const site = {
  name: "하이픈",
  nameEn: "HYPHEN",
  affiliation: "한양대학교 원자력공학과 1학년 3D 프린팅 동아리",

  // 대문 문구 (임시 문구 — 최종안 정해지면 바꾸기)
  heroTitle: "아이디어를 손에 잡히는 형태로,\n하이픈",
  heroSubtitle:
    "처음이어도 괜찮아요. 2주에 한 번, 함께 3D 모델을 만들고 직접 출력해 봅니다.",

  // 숫자 강조 영역
  stats: [
    { value: "2026.08.31", label: "창립", en: "ESTABLISHED" },
    { value: "13", unit: "명", label: "부원", en: "MEMBERS" },
    { value: "2", unit: "주마다", label: "정기 모델링", en: "REGULAR SESSION" },
  ],

  // 지원하기 버튼이 연결될 구글폼 주소 (TODO: 실제 구글폼 주소로 바꾸기)
  applyUrl: "https://forms.gle/REPLACE_ME",

  // 인스타그램 주소 (TODO: 실제 계정으로 바꾸기)
  instagramUrl: "https://www.instagram.com/",
  instagramHandle: "@hyphen_hanyang (임시)",

  // 연락처, 활동 장소 (TODO)
  email: "hyphen@example.com (임시)",
  place: "한양대학교 서울캠퍼스 (정확한 장소 추가 예정)",
};

// 상단 메뉴. 순서를 바꾸거나 이름을 고치려면 여기만 수정하세요.
export const navItems = [
  { href: "/about", label: "소개" },
  { href: "/join", label: "신입생" },
  { href: "/guide", label: "가이드" },
  { href: "/projects", label: "프로젝트" },
  { href: "/notice", label: "공지" },
];
