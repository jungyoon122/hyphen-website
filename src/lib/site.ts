// ──────────────────────────────────────────────
// 사이트 전체에서 쓰는 글과 링크를 모아 둔 파일입니다.
// 동아리 정보가 바뀌면 이 파일만 고치면 모든 페이지에 반영돼요.
// 내용은 2026-12 인스타그램 소개 게시물을 바탕으로 정리했어요.
// "TODO"라고 적힌 곳은 아직 정해지지 않은 값이에요.
// ──────────────────────────────────────────────

export const site = {
  name: "하이픈",
  nameEn: "HY-PHEN",
  affiliation: "한양대학교 원자력공학과 공식 디자인·엔지니어링 동아리",

  // 대문 문구. 줄바꿈은 \n, *별표* 사이 글자는 주황색으로 강조돼요.
  heroTitle: "한양대학교\n원자력공학과는\n*직접* 만듭니다.",
  heroSubtitle: "CAD로 설계하고, 3D 프린팅·하드웨어로 만드는 동아리. 몰라도 OK, 일단 해보자!",

  // 숫자 강조 영역
  stats: [
    { value: "2026.09", label: "활동 시작", en: "STARTED" },
    { value: "2026.11", label: "공식 인준 · 학생총회", en: "APPROVED" },
    { value: "상시", label: "모집 중", en: "RECRUITING" },
    { value: "2", unit: "주마다", label: "목요일 정기모임", en: "MEETING" },
  ],

  // 정기모임·장소·회비
  meeting: "2주에 한 번 목요일 저녁 7–8시",
  place: "이순규 Lounge Room 10",
  placeNote: "상황에 따라 장소가 바뀔 수 있어요",
  fee: "월 1만 원",

  // 동아리 가입 신청서 주소 (TODO: 신청서 링크가 생기면 여기에 넣기. 비어 있으면 "준비 중"으로 보여요)
  applyUrl: "",

  // 질문용 1:1 오픈채팅
  openChatUrl: "https://open.kakao.com/o/szFAl2Wi",

  // 한양대학교 원자력공학과 홈페이지
  deptUrl: "https://nuclear.hanyang.ac.kr/ko",

  // 공식 인스타그램
  instagramUrl: "https://www.instagram.com/hy_phen0831/",
  instagramHandle: "@hy_phen0831",
};

// 상단 메뉴. 순서를 바꾸거나 이름을 고치려면 여기만 수정하세요.
// highlight: true 인 메뉴는 색을 달리해서 눈에 띄게 보여 줘요.
export const navItems = [
  { href: "/about", label: "소개" },
  { href: "/projects", label: "활동" },
  { href: "/guide", label: "자료실" },
  { href: "/notice", label: "게시판" },
  { href: "/join", label: "지원하기", highlight: true },
];

// 게시판 글. 인스타 게시물에 나온 사실로 만든 글이에요. (2단계에서 운영자가 직접 쓰는 글로 바뀌어요)
// 날짜는 정확한 날을 몰라서 "연-월"까지만 적었어요.
export const sampleNotices = [
  { category: "소식", title: "원자력공학과 공식 동아리로 인준되었습니다 (학생총회)", date: "2026-11" },
  { category: "활동", title: "정기활동 ‘모의주문’ 진행 방식 안내", date: "2026-09" },
  { category: "안내", title: "정기모임: 격주 목요일 저녁 7–8시, 이순규 Lounge Room 10", date: "2026-09" },
  { category: "소식", title: "HY-PHEN 활동을 시작합니다", date: "2026-09" },
];

// 이름의 뜻 (HY-PHEN)
export const nameMeaning = [
  { key: "HY", word: "Hanyang" },
  { key: "P", word: "Printing &" },
  { key: "H", word: "Hardware" },
  { key: "E", word: "Engineering" },
  { key: "N", word: "Network" },
];
