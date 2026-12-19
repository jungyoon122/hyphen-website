// 가이드 목록입니다. 새 가이드를 추가하려면
// 1) 아래 배열에 한 줄을 추가하고
// 2) src/app/guide/<slug>/page.tsx 파일을 만들면 됩니다.
export const guides = [
  {
    slug: "fusion-360",
    title: "Fusion 360 설치하기",
    description: "학생 무료 라이선스 신청부터 설치, 자주 나는 오류까지 한 번에.",
    ready: true,
  },
  {
    slug: "printer",
    title: "3D 프린터 사용법",
    description: "동아리 프린터로 처음 출력해 보기.",
    ready: false,
  },
  {
    slug: "slicer",
    title: "슬라이서 사용법",
    description: "3D 모델을 프린터가 읽을 수 있는 파일로 바꾸는 방법.",
    ready: false,
  },
];
