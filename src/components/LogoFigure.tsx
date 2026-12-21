// 메인 대문 오른쪽의 원형 로고.
// 로고 글자가 도형이라 잘 안 읽혀서, 주기적으로 "번쩍" 하며 글자가 잠깐 바뀌어 보여요.
//  1) 로고 글자 자리에 H·Y·P·H·E·N이 하나씩 번쩍 나타남
//  2) 잠깐 "HYPHEN"으로 읽힌 뒤, 다시 하나씩 원래 로고로 돌아감
//  3) 로고 위로 빛이 한 번 지나감 → 몇 초 쉬고 반복
// 시간과 움직임은 globals.css의 "대문 로고 번쩍임" 부분에서 바꿀 수 있어요.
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="하이픈 로고 (HYPHEN)" className="absolute inset-0 h-full w-full" />

        {/* 글자 자리마다: 로고 도형을 잠깐 가리고 읽기 쉬운 글자를 보여 줌 */}
        {glyphs.map((g, i) => (
          <span
            key={i}
            aria-hidden
            className="logo-flash absolute top-[41.5%] flex h-[17.5%] items-center justify-center bg-brand-dark font-mono font-bold text-white"
            style={{ left: `${g.from}%`, width: `${g.to - g.from}%`, animationDelay: `${1.2 + i * 0.12}s` }}
          >
            {g.ch}
          </span>
        ))}

        {/* 로고 위를 지나가는 빛 */}
        <span
          aria-hidden
          className="logo-shine absolute inset-0"
          style={{ maskImage: `url(${LOGO})`, WebkitMaskImage: `url(${LOGO})` }}
        />
      </div>
    </figure>
  );
}
