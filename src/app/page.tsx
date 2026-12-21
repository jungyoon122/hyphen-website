import Image from "next/image";
import Link from "next/link";
import ApplyButton from "@/components/ApplyButton";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

// 메인 페이지 ( / )
export default function Home() {
  return (
    <>
      {/* 1. 큰 대문 */}
      <section className="bg-brand-dark text-white">
        <div className="mx-auto grid max-w-6xl md:grid-cols-[1.1fr_1fr]">
          <div className="px-5 py-16 md:py-28 md:pr-12">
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
          {/* 하이픈 로고 (검은색↔흰색을 바꾼 흰색 로고) */}
          <div className="order-first flex items-center justify-center px-5 pt-14 md:order-none md:border-l md:border-white/10 md:px-12 md:py-14">
            <Image
              src="/images/hyphen-logo-circle-white.png"
              alt="하이픈 로고"
              width={1582}
              height={1602}
              priority
              className="h-auto w-full max-w-[220px] md:max-w-[380px]"
            />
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

      {/* 3. 상시 모집 배너 */}
      <section className="mx-auto max-w-6xl px-5 pt-14">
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

      {/* 4. 최근 프로젝트 / 공지 (2단계 전까지는 준비 중) */}
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[2fr_1fr]">
        <div>
          <SectionTitle title="프로젝트" en="PROJECTS" href="/projects" />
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
        </div>
        <div>
          <SectionTitle title="공지" en="NOTICE" href="/notice" />
          <ul className="divide-y divide-gray-200">
            <li className="py-4 text-gray-500">등록된 공지가 없습니다.</li>
          </ul>
        </div>
      </section>

      {/* 5. 바로가기 */}
      <section className="border-t border-gray-200 bg-brand-light">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-2">
          <QuickLink href="/guide/fusion-360" en="GUIDE" title="Fusion 360 설치 가이드" text="학생 무료 라이선스 신청부터 설치까지" />
          <QuickLink href={site.instagramUrl} en="INSTAGRAM" title="하이픈 인스타그램" text="활동 소식과 작품 사진" external />
        </div>
      </section>
    </>
  );
}

function QuickLink({
  href, en, title, text, external = false,
}: { href: string; en: string; title: string; text: string; external?: boolean }) {
  const className =
    "group flex items-center justify-between border-t border-gray-300 first:border-t-0 sm:border-t-0 px-5 py-10 first:sm:border-r sm:px-8 sm:first:pl-5 hover:bg-white";
  const body = (
    <>
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-accent">{en}</p>
        <p className="mt-2 text-xl font-bold text-gray-900">{title}</p>
        <p className="mt-1 text-gray-600">{text}</p>
      </div>
      <span className="text-2xl text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand">→</span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>{body}</a>
  ) : (
    <Link href={href} className={className}>{body}</Link>
  );
}
