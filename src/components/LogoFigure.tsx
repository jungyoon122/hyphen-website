// 메인 대문 오른쪽의 원형 로고 그림.
// 처음 들어오면 살짝 커지면서 나타나요 (움직임은 globals.css의 .logo-figure).
const LOGO = "/images/hyphen-logo-circle-white.png"; // 남색 대문 위라 흰 로고

export default function LogoFigure() {
  return (
    <figure className="logo-figure relative w-full max-w-[400px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} alt="하이픈 로고 (HYPHEN)" className="aspect-[1582/1602] w-full" />
    </figure>
  );
}
