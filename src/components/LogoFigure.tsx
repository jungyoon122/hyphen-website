// 메인 대문 오른쪽의 원형 로고 — "3D 프린팅" 효과
// 15초마다 한 번씩:
//  1) 설계도처럼 점선 원과 "H Y P H E N" 윤곽 글자가 먼저 보임 (로고 글자를 읽을 수 있게)
//  2) 3D 프린터가 아래에서 위로 한 층씩 쌓듯 로고가 만들어지며 글자 자리를 덮음
//  3) 완성된 로고가 잠시 머문 뒤 다시 처음으로
// 시간은 globals.css의 "대문 로고 3D 프린팅" 부분에서 바꿀 수 있어요.
const LOGO = "/images/hyphen-logo-circle-white.png"; // 남색 대문 위라 흰 로고

// 로고 그림 속 각 글자의 자리 (왼쪽 끝 %, 오른쪽 끝 %)
const glyphs = [
  { ch: "H", from: 3.5, to: 11 },
  { ch: "Y", from: 13.5, to: 36.5 },
  { ch: "P", from: 39, to: 52.3 },
  { ch: "H", from: 54.8, to: 70.5 },
  { ch: "E", from: 73.3, to: 86 },
  { ch: "N", from: 88.7, to: 96.5 },
];

export default function LogoFigure() {
  return (
    <figure className="logo-figure relative w-full max-w-[400px]">
      <div className="relative aspect-[1582/1602]">
        {/* 설계도: 점선 원 */}
        <span aria-hidden className="logo-blueprint absolute inset-[1.5%] rounded-full border-2 border-dashed border-[#8fc0ff]/50" />
        {/* 설계도: 윤곽 글자 */}
        {glyphs.map((g, i) => (
          <span
            key={i}
            aria-hidden
            className="logo-outline absolute top-[41.5%] flex h-[17.5%] items-center justify-center font-mono font-bold"
            style={{ left: `${g.from}%`, width: `${g.to - g.from}%` }}
          >
            {g.ch}
          </span>
        ))}

        {/* 실제 로고 (아래부터 차오르며 나타남) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="하이픈 로고 (HYPHEN)" className="logo-print absolute inset-0 h-full w-full" />

        {/* 프린터 노즐이 지나가는 빛줄기 */}
        <span aria-hidden className="logo-nozzle absolute -left-[6%] -right-[6%] h-0.5 bg-[#8fc0ff] shadow-[0_0_12px_#8fc0ff]" />
      </div>
    </figure>
  );
}
