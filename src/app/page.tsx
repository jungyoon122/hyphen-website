import Link from "next/link";
import ApplyButton from "@/components/ApplyButton";
import { site } from "@/lib/site";

// 메인 페이지 ( / )
export default function Home() {
  return (
    <>
      {/* 1. 큰 대문 */}
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand opacity-60" />
        <div className="pointer-events-none absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-white/5" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-32">
          <p className="text-sm font-semibold tracking-widest text-accent">{site.affiliation}</p>
          <h1 className="mt-4 whitespace-pre-line text-4xl font-extrabold leading-tight md:text-6xl">
            {site.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-300">{site.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ApplyButton />
            <Link
              href="/about"
              className="inline-block rounded-full border border-white/40 px-7 py-3 font-bold hover:bg-white/10"
            >
              하이픈 알아보기
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 숫자 강조 */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-gray-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {site.stats.map((stat) => (
            <div key={stat.label} className="py-8 text-center">
              <p className="text-3xl font-extrabold text-brand md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 상시 모집 배너 */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-accent/15 p-8 ring-1 ring-accent/40 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-sm font-bold text-brand-dark">
              상시 모집 중
            </span>
            <p className="mt-3 text-2xl font-extrabold text-brand-dark">지금 바로 하이픈에 합류하세요!</p>
            <p className="mt-1 text-gray-600">3D 프린팅 경험이 없어도 괜찮아요. 기초부터 함께 시작합니다.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ApplyButton />
            <Link href="/join" className="inline-block rounded-full bg-white px-7 py-3 font-bold text-brand ring-1 ring-gray-200 hover:bg-gray-50">
              신입생 안내
            </Link>
          </div>
        </div>
      </section>

      {/* 4. 최근 프로젝트 / 공지 (2단계 전까지는 준비 중) */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-12 md:grid-cols-3">
        <div className="md:col-span-2">
          <SectionTitle title="최근 프로젝트" href="/projects" />
          <div className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="overflow-hidden rounded-xl border border-gray-200">
                <div className="flex aspect-[4/3] items-center justify-center bg-gray-100 text-3xl">🧩</div>
                <div className="p-4">
                  <p className="font-bold text-gray-400">작품 준비 중</p>
                  <p className="mt-1 text-sm text-gray-400">첫 작품을 기다리고 있어요</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle title="공지" href="/notice" />
          <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200">
            <li className="p-4 text-gray-400">아직 공지가 없어요.</li>
          </ul>
        </div>
      </section>

      {/* 5. 바로가기 */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2">
          <Link
            href="/guide/fusion-360"
            className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-3xl">🧊</p>
            <p className="mt-3 text-xl font-bold text-brand">Fusion 360 설치 가이드</p>
            <p className="mt-1 text-gray-500">학생 무료 라이선스 신청부터 설치까지 →</p>
          </Link>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-3xl">📸</p>
            <p className="mt-3 text-xl font-bold text-brand">인스타그램</p>
            <p className="mt-1 text-gray-500">하이픈의 활동 소식 보러 가기 →</p>
          </a>
        </div>
      </section>
    </>
  );
}

function SectionTitle({ title, href }: { title: string; href: string }) {
  return (
    <div className="mb-4 flex items-end justify-between border-b-2 border-brand pb-2">
      <h2 className="text-xl font-extrabold text-brand">{title}</h2>
      <Link href={href} className="text-sm text-gray-500 hover:text-brand">
        더보기 +
      </Link>
    </div>
  );
}
