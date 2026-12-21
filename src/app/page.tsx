import Link from "next/link";
import LogoFigure from "@/components/LogoFigure";
import ApplyButton from "@/components/ApplyButton";
import NoticeList from "@/components/NoticeList";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

// 메인 페이지 ( / )
// 흰 바탕 + 남색. 설계 도면처럼 칸을 선으로 나눴어요.
export default function Home() {
  const titleLines = site.heroTitle.split("\n");
  return (
    <>
      {/* 1. 대문: 왼쪽 문구, 오른쪽 로고 도면 */}
      <section className="border-b border-ink bg-brand-dark text-white">
        <div className="mx-auto grid max-w-7xl md:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-between px-6 pb-12 pt-10 md:py-16 md:pr-14">
            <div className="label flex flex-wrap gap-x-6 gap-y-1 text-white/60">
              <span>Hanyang Univ. · Nuclear Engineering</span>
            </div>
            <div className="mt-10 md:mt-14">
              {/* 인스타 게시물처럼 제목 위에 짧은 주황 막대 */}
              <span className="mb-6 block h-1.5 w-16 bg-hot" aria-hidden />
              <h1 className="text-[40px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-6xl md:text-[68px]">
                {titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {/* *별표* 사이 글자는 주황색 */}
                    {line.split("*").map((part, j) =>
                      j % 2 === 1 ? <span key={j} className="text-hot">{part}</span> : part,
                    )}
                  </span>
                ))}
              </h1>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-white/75">{site.heroSubtitle}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ApplyButton inverted />
                <Link href="/about" className="inline-flex items-center gap-6 border border-white/50 px-7 py-4 font-bold hover:bg-white/10">
                  HY-PHEN이 뭐예요? <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center border-t border-white/15 px-10 pb-14 pt-16 md:border-l md:border-t-0 md:border-white/15 md:px-14 md:py-20">
            <span className="label absolute right-5 top-4 text-white/50">H·Y·P·H·E·N</span>
            <LogoFigure />
          </div>
        </div>
      </section>

      {/* 2. 숫자 */}
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {site.stats.map((stat, i) => (
            <div key={stat.label} className={`px-6 py-6 md:py-10 ${i % 2 === 1 ? "border-l border-ink/15" : ""} ${i >= 2 ? "border-t border-ink/15 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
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
              아이디어를 공유해주세요.<br /> 만드는 건 같이 합니다.
            </p>
            <p className="mt-3 text-white/75">CAD를 처음 접하는 분도, 이미 익숙한 분도. 관심 있는 선배·학우 누구나.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ApplyButton inverted />
            <a href={site.openChatUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-6 border border-white/50 px-7 py-4 font-bold hover:bg-white/10">
              오픈채팅 문의 <span aria-hidden>↗</span>
            </a>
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

      {/* 5. 최근 활동: 모의주문 결과물 */}
      <section className="border-t border-ink">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <SectionTitle no="03" en="Activity" title="모의주문, 이렇게 나왔어요" href="/projects" />
          <div className="grid gap-px border border-ink bg-ink sm:grid-cols-3">
            {recent.map((r) => (
              <figure key={r.src} className="bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.src} alt={r.title} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="border-t border-ink p-4">
                  <p className="font-bold">{r.title}</p>
                  <p className="label mt-1 text-ink/50">{r.tag}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// 최근 활동 사진 (인스타 게시물에서 잘라 온 사진이에요. 원본 사진이 생기면 바꿔 주세요)
const recent = [
  { src: "/images/activity/order-character.jpg", title: "캐릭터 피규어 모델링", tag: "모의주문 · Fusion 360" },
  { src: "/images/activity/order-gear.jpg", title: "기어 구조 설계", tag: "모의주문 · Fusion 360" },
  { src: "/images/activity/order-files.jpg", title: "부원들이 만든 모델 모음", tag: "모의주문 · 2026.10" },
];

// 바로가기 목록. shape = 왼쪽 위 작은 도형 (로고에 쓰인 네모·동그라미·세모)
const quickLinks: QuickLinkProps[] = [
  { href: "/guide/fusion-360", title: "Fusion 360 가이드", text: "설치부터 차근차근", shape: "triangle" },
  { href: "/projects", title: "활동 소개", text: "모의주문 · 프로젝트 · 대외활동", shape: "square" },
  { href: site.openChatUrl, title: "질문용 오픈채팅", text: "궁금한 건 1:1로 물어보세요", shape: "circle", external: true },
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
