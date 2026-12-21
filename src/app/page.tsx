import Link from "next/link";
import HeroLogo from "@/components/HeroLogo";
import ApplyButton from "@/components/ApplyButton";
import NoticeList from "@/components/NoticeList";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

// 메인 페이지 ( / )
export default function Home() {
  return (
    <>
      {/* 1. 큰 대문: 왼쪽 문구 + 오른쪽 원형 로고 애니메이션 */}
      <section className="bg-brand-dark text-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-[1.1fr_1fr]">
          <div className="px-5 pb-16 pt-10 md:py-28 md:pr-12">
            <p className="text-sm tracking-[0.2em] text-gray-400">SINCE 2026</p>
            <h1 className="mt-5 whitespace-pre-line text-4xl font-bold leading-[1.25] md:text-[52px]">
              {site.heroTitle}
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-gray-300">{site.heroSubtitle}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ApplyButton inverted />
              <Link
                href="/about"
                className="inline-flex items-center border border-white/40 px-7 py-3.5 font-semibold hover:bg-white/10"
              >
                동아리 소개
              </Link>
            </div>
          </div>
          <div className="order-first flex items-center justify-center px-5 pt-14 md:order-none md:border-l md:border-white/10 md:px-12 md:py-14">
            <HeroLogo />
          </div>
        </div>
      </section>

      {/* 2. 숫자 강조 */}
      <section className="border-b border-gray-200">
        <div className="mx-auto grid max-w-6xl grid-cols-1 px-5 sm:grid-cols-3">
          {site.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-10 sm:px-8 ${i > 0 ? "border-t border-gray-200 sm:border-l sm:border-t-0" : "sm:pl-0"}`}
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-accent">{stat.en}</p>
              <p className="mt-3 text-4xl font-bold text-brand-dark md:text-5xl">
                {stat.value}
                {stat.unit && <span className="ml-1 text-xl font-semibold text-gray-700">{stat.unit}</span>}
              </p>
              <p className="mt-2 text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 공지사항(왼쪽) + 바로가기(오른쪽) */}
      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 md:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0">
          <SectionTitle title="공지사항" en="NOTICE" href="/notice" />
          <NoticeList limit={6} />
        </div>
        <div>
          <SectionTitle title="바로가기" en="QUICK LINKS" />
          <div className="grid grid-cols-2 border-l border-t border-gray-300">
            {quickLinks.map((q) => (
              <QuickLink key={q.title} {...q} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. 상시 모집 배너 */}
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <div className="flex flex-col justify-between gap-6 border border-brand border-l-[6px] px-7 py-7 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-accent">상시 모집 중</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">하이픈 신입 부원을 모집합니다</p>
            <p className="mt-2 text-gray-600">3D 프린팅 경험이 없어도 괜찮습니다. 기초부터 함께 시작합니다.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ApplyButton />
            <Link href="/join" className="inline-flex items-center border border-gray-300 px-7 py-3.5 font-semibold text-gray-800 hover:border-brand hover:text-brand">
              신입생 안내
            </Link>
          </div>
        </div>
      </section>


      {/* 5. 최근 활동 (2단계 전까지는 준비 중) */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <SectionTitle title="최근 활동" en="ACTIVITY" href="/projects" />
        <div className="grid gap-6 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n}>
              <div className="flex aspect-[4/3] items-center justify-center bg-gray-100 text-sm text-gray-400">
                사진 준비 중
              </div>
              <p className="mt-3 font-semibold text-gray-400">작품 준비 중</p>
              <p className="mt-1 text-sm text-gray-400">-</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

// 바로가기 목록. shape = 왼쪽 위 작은 도형 (로고에 쓰인 네모·동그라미·세모)
const quickLinks: QuickLinkProps[] = [
  { href: "/join", title: "지원하기", text: "상시 모집 중", shape: "square" },
  { href: "/guide/fusion-360", title: "Fusion 360 가이드", text: "설치부터 차근차근", shape: "triangle" },
  { href: "/about", title: "동아리 소개", text: "하이픈은 어떤 곳?", shape: "circle" },
  { href: "/projects", title: "활동 갤러리", text: "부원들이 만든 작품", shape: "square" },
  { href: site.instagramUrl, title: "인스타그램", text: "활동 소식과 사진", shape: "circle", external: true },
  { href: "/about#contact", title: "동아리방 위치", text: "활동 장소 · 연락처", shape: "triangle" },
];

type QuickLinkProps = {
  href: string;
  title: string;
  text: string;
  shape: "square" | "circle" | "triangle";
  external?: boolean;
};

function QuickLink({ href, title, text, shape, external = false }: QuickLinkProps) {
  const shapeClass = {
    square: "",
    circle: "rounded-full",
    triangle: "[clip-path:polygon(0_0,100%_50%,0_100%)]",
  }[shape];
  const className =
    "group relative flex min-h-[124px] flex-col justify-between border-b border-r border-gray-300 p-5 transition hover:bg-brand hover:text-white";
  const body = (
    <>
      <span className={`h-3.5 w-3.5 bg-brand group-hover:bg-white ${shapeClass}`} aria-hidden />
      <span>
        <span className="block text-[17px] font-bold">{title}</span>
        <span className="mt-1 block text-sm text-gray-500 group-hover:text-white/70">{text}</span>
      </span>
      <span className="absolute right-4 top-4 text-gray-400 group-hover:text-white" aria-hidden>
        {external ? "↗" : "→"}
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>{body}</a>
  ) : (
    <Link href={href} className={className}>{body}</Link>
  );
}
