import { site } from "@/lib/site";

// 메인 첫 화면의 원형 로고 + 글자 애니메이션입니다.
// 움직임은 모두 globals.css의 "대문 로고 애니메이션" 부분에 있어요.
//
// 순서 (처음 들어올 때 한 번만):
//  1) 원이 나타남
//  2) 원 안에 읽기 쉬운 "HYPHEN" 글자가 한 글자씩 나타남
//  3) 그 글자가 아래로 내려가며 사라지고, 같은 자리에 로고 글자가 또렷해짐 (모핑 느낌)
//  4) 로고 글자 위로 빛이 한 번 지나감, 원 아래에 "HYPHEN" 이름이 자리 잡음
const LOGO = "/images/hyphen-logo-circle-white.png";
const letters = site.nameEn.split("");

export default function HeroLogo() {
  return (
    <div className="hero-logo w-full max-w-[240px] md:max-w-[360px]">
      {/* 원형 로고: 원 부분과 글자 부분을 따로 움직이려고 같은 그림을 겹쳐 씁니다 */}
      <div className="relative aspect-[1582/1602]" role="img" aria-label="하이픈 로고">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="" className="hero-logo-ring absolute inset-0 h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} alt="" className="hero-logo-letters absolute inset-0 h-full w-full" />
        {/* 로고 글자 위를 지나가는 빛 */}
        <div className="hero-logo-shine absolute inset-0" style={{ maskImage: `url(${LOGO})`, WebkitMaskImage: `url(${LOGO})` }} />

        {/* 원 안에 먼저 보이는 읽기 쉬운 글자 */}
        <p className="hero-logo-word absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center font-bold text-white" aria-hidden>
          {letters.map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.5 + i * 0.09}s` }}>{ch}</span>
          ))}
        </p>
      </div>

      {/* 원 아래 이름 */}
      <p className="hero-logo-caption mt-8 text-center text-white" aria-hidden>
        {letters.map((ch, i) => (
          <span key={i} style={{ animationDelay: `${1.9 + i * 0.07}s` }}>{ch}</span>
        ))}
      </p>
    </div>
  );
}
