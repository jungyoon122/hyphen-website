import Link from "next/link";
import LogoFigure from "@/components/LogoFigure";
import ApplyButton from "@/components/ApplyButton";
import NoticeList from "@/components/NoticeList";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

// 메인 페이지 ( / ) — 새 디자인 시안
// 방향: 흰 바탕 + 남색(원래 사이트 색감). 설계 도면처럼 칸을 선으로 나눴어요.
export default function Home() {
  const titleLines = site.heroTitle.split("\n");
  return (
    <>
      {/* 1. 대문: 왼쪽 문구, 오른쪽 로고 도면
          들어오자마자 버튼과 로고가 다 보이도록, 글자·로고 크기를 화면 높이(svh)에 맞춰요.
          대문이 화면을 꽉 채워서, 아래 숫자 칸은 스크롤해야 나와요 (64px·100px = 상단 바 높이)
          휴대폰(max-md)에서는 문구 → 큰 로고 → 버튼 순서로 한 줄로 쌓아요 (order 숫자가 순서) */}
      <section className="border-b border-ink bg-brand-dark text-white">
        <div className="mx-auto min-h-[calc(100svh-64px)] max-w-7xl max-md:flex max-md:flex-col max-md:p-6 md:grid md:min-h-[calc(100svh-100px)] md:grid-cols-[1.15fr_1fr] md:grid-rows-1">
          <div className="max-md:contents md:flex md:flex-col md:justify-between md:py-10 md:pl-6 md:pr-10">
            <div className="label flex flex-wrap gap-x-6 gap-y-1 text-white/60 max-md:hidden">
              <span>[ 3D Printing Club ]</span>
              <span>Est. 2026.08.31</span>
            </div>
            <div className="max-md:contents md:my-auto md:pt-6">
              <h1 className="text-[38px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-5xl md:text-[clamp(40px,min(8svh,6.5vw),68px)]">
                {titleLines.map((line, i) =>
                  i === titleLines.length - 1 ? (
                    <span key={i} className="mt-1 flex items-center gap-4">
                      {/* 하이픈 이름 그대로, 짧은 가로 막대(-) */}
                      <span className="inline-block h-[0.14em] w-[0.9em] bg-[#7fb0e8]" aria-hidden />
                      {line}
                    </span>
                  ) : (
                    <span key={i} className="block">{line}</span>
                  ),
                )}
              </h1>
              <p className="mt-4 max-w-md text-base md:mt-5 md:text-[17px] leading-relaxed text-white/75">{site.heroSubtitle.split("\n").map((line) => (
                  <span key={line} className="block text-balance">{line}</span>
                ))}</p>
              <div className="flex gap-3 max-md:order-2 max-md:*:flex-1 max-md:*:justify-center max-md:*:whitespace-nowrap md:mt-7 md:flex-wrap">
                <ApplyButton inverted toJoinPage className="max-sm:!gap-3 max-sm:!px-4" />
                <Link href="/about" className="inline-flex items-center gap-6 border border-white/50 px-7 py-4 font-bold hover:bg-white/10 max-sm:!gap-3 max-sm:!px-4">
                  동아리 소개 <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center max-md:order-1 max-md:flex-1 max-md:pb-5 max-md:pt-12 md:border-l md:border-white/15 md:px-14 md:pb-6 md:pt-14">
            <LogoFigure />
          </div>
        </div>
      </section>

      {/* 2. 숫자 */}
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-[1.35fr_1fr_1fr] sm:grid-cols-3">
          {site.stats.map((stat, i) => (
            <div key={stat.label} className={`px-4 py-6 sm:px-6 md:py-10 ${i > 0 ? "border-l border-ink/15" : "pl-6"}`}>
              <p className="label text-ink/50">
                <span className="mr-3 text-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="hidden sm:inline">{stat.en}</span>
              </p>
              <p className={`mt-4 text-[18px] font-bold tracking-tight sm:text-4xl md:mt-5 md:text-5xl ${/\d/.test(stat.value) ? "font-mono" : "font-sans font-extrabold"}`}>
                {stat.value}
                {stat.unit && <span className="ml-1 font-sans text-xs font-bold sm:ml-2 sm:text-lg">{stat.unit}</span>}
              </p>
              <p className="mt-1 text-sm text-ink/60 md:mt-2 md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 상시 모집 띠 (사이트에서 가장 눈에 띄는 곳) */}
      <section className="bg-brand text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="label font-bold">● Now recruiting — 상시 모집 중</p>
            <p className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight md:text-4xl">
              경험이 없어도 괜찮아요.<br className="md:hidden" /> 기초부터 같이 만듭니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ApplyButton inverted />
            <Link href="/join" className="inline-flex items-center gap-6 border border-white/50 px-7 py-4 font-bold hover:bg-white/10">
              신입생 안내 <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. 공지사항(왼쪽) + 바로가기(오른쪽) */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-16 md:grid-cols-[1.45fr_1fr] md:py-20">
        <div className="min-w-0">
          <SectionTitle no="01" en="Notice" title="공지사항" href="/notice" />
          <NoticeList limit={6} />
        </div>
        <div>
          <SectionTitle no="02" en="Index" title="바로가기" />
          <ul className="border-t border-ink">
            {quickLinks.map((q, i) => (
              <QuickLink key={q.title} no={i + 1} {...q} />
            ))}
          </ul>
        </div>
      </section>

      {/* 5. 최근 활동 (2단계 전까지는 준비 중) */}
      <section className="border-t border-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <SectionTitle no="03" en="Activity" title="최근 활동" href="/projects" />
          <div className="grid gap-px border border-ink bg-ink sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-paper">
                <div className="layer-lines flex aspect-[16/9] sm:aspect-[4/3] items-end p-4">
                  <span className="label bg-paper px-2 py-1 text-ink/60">Printing… {String(n).padStart(2, "0")}</span>
                </div>
                <div className="border-t border-ink p-4">
                  <p className="font-bold text-ink/40">작품 준비 중</p>
                  <p className="label mt-1 text-ink/40">2027.—.—</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// 바로가기 목록. shape = 왼쪽 위 작은 도형 (로고에 쓰인 네모·동그라미·세모)
const quickLinks: QuickLinkProps[] = [
  { href: "/guide/fusion-360", title: "Fusion 360 가이드", text: "설치부터 차근차근", shape: "triangle" },
  { href: "/projects", title: "활동 갤러리", text: "부원들이 만든 작품", shape: "square" },
  { href: "/about#contact", title: "연락처", text: "이메일 · 인스타그램", shape: "circle" },
  { href: site.instagramUrl, title: "인스타그램", text: "활동 소식과 사진", shape: "circle", external: true },
  { href: site.deptUrl, title: "원자력공학과 홈페이지", text: "한양대학교 원자력공학과", shape: "square", external: true },
];

type QuickLinkProps = {
  href: string;
  title: string;
  text: string;
  shape: "square" | "circle" | "triangle";
  external?: boolean;
};

function QuickLink({ href, title, text, shape, external = false, no }: QuickLinkProps & { no: number }) {
  const shapeClass = {
    square: "",
    circle: "rounded-full",
    triangle: "[clip-path:polygon(0_0,100%_50%,0_100%)]",
  }[shape];
  const className =
    "group grid grid-cols-[28px_14px_1fr_auto] items-center gap-3 border-b border-ink/15 py-4 hover:bg-ink hover:px-3 hover:text-paper transition-[padding]";
  const body = (
    <>
      <span className="label text-ink/40 group-hover:text-paper/50">{String(no).padStart(2, "0")}</span>
      <span className={`h-2.5 w-2.5 bg-ink group-hover:bg-white ${shapeClass}`} aria-hidden />
      <span className="min-w-0">
        <span className="block font-bold">{title}</span>
        <span className="block text-sm text-ink/50 group-hover:text-paper/60">{text}</span>
      </span>
      <span aria-hidden>{external ? "↗" : "→"}</span>
    </>
  );
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={className}>{body}</a>
      ) : (
        <Link href={href} className={className}>{body}</Link>
      )}
    </li>
  );
}
