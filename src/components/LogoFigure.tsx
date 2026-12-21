// 메인 대문 오른쪽의 원형 로고 "도면".
// 로고 글자가 기하학 도형이라 처음 보면 잘 안 읽혀서,
// 설계 도면에 부품 이름을 적듯 글자마다 선을 내려 H·Y·P·H·E·N을 달아 줬어요.
// 선의 위치(left 값, %)는 로고 그림 속 각 글자의 가운데 위치입니다.
const LOGO = "/images/hyphen-logo-circle-white.png"; // 남색 대문 위라 흰 로고
const guides = [
  { ch: "H", left: 5 },
  { ch: "Y", left: 25 },
  { ch: "P", left: 45.5 },
  { ch: "H", left: 62.5 },
  { ch: "E", left: 79.5 },
  { ch: "N", left: 92.5 },
];

export default function LogoFigure() {
  return (
    <figure className="logo-figure relative w-full max-w-[420px] pb-[24%]">
      <div className="relative aspect-[1582/1602]" role="img" aria-label="하이픈 로고 (HYPHEN)">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="" className="absolute inset-0 h-full w-full" />

        {/* 글자마다 아래로 내려오는 안내선 + 글자 */}
        {guides.map((g, i) => (
          <div key={i} className="absolute top-[59%] h-[52%] -translate-x-1/2" style={{ left: `${g.left}%` }} aria-hidden>
            <span
              className="logo-guide-line absolute left-1/2 top-0 h-full w-px bg-[#7fb0e8]"
              style={{ animationDelay: `${0.6 + i * 0.08}s` }}
            />
            <span
              className="logo-guide-letter absolute left-1/2 top-full mt-2 -translate-x-1/2 font-mono text-[15px] font-bold text-white md:text-base"
              style={{ animationDelay: `${1.0 + i * 0.08}s` }}
            >
              {g.ch}
            </span>
          </div>
        ))}
      </div>
    </figure>
  );
}
