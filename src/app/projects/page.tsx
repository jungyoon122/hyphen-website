import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "활동" };

// 활동 페이지 ( /projects ) — 인스타그램 게시물의 활동 소개를 옮겼어요.
// 사진은 게시물에서 잘라 온 것이라 화질이 낮아요. 원본 사진이 생기면 public/images/activity 안의 파일을 바꿔 주세요.
const flow = [
  { title: "매주 주문 주제 공개", text: "이번 주에 설계할 주제 하나가 공개돼요" },
  { title: "각자 설계 · 제작", text: "Fusion 360으로 그리고, 필요하면 출력까지" },
  { title: "2주마다 리뷰 · 투표", text: "정기모임에서 결과물을 보여주고 부원투표" },
  { title: "학기 말 온도별 상품", text: "모은 온도가 가장 높은 사람부터 상품" },
];

const orderPhotos = [
  { src: "/images/activity/order-files.jpg", alt: "모의주문으로 만든 모델 모음" },
  { src: "/images/activity/order-character.jpg", alt: "캐릭터 피규어 모델링" },
  { src: "/images/activity/order-gear.jpg", alt: "기어 구조 설계" },
  { src: "/images/activity/order-exercise.jpg", alt: "CAD 연습 모델 모음" },
];

const projectPhotos = [
  { src: "/images/activity/project-1.jpg", alt: "아두이노 컨트롤러로 게임하기" },
  { src: "/images/activity/project-2.jpg", alt: "아두이노 회로와 비행 게임" },
  { src: "/images/activity/project-3.jpg", alt: "조이스틱과 LED 회로 만들기" },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="활동" description="정기활동 ‘모의주문’을 기본으로, 만들고 싶은 건 뭐든 만들어요." />

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 md:space-y-24">
        {/* 모의주문 */}
        <section>
          <SectionTitle no="01" en="Regular · 정기활동" title="모의주문" />
          <p className="-mt-2 mb-8 text-lg text-ink/70">서로의 설계 요청을 실제 주문처럼 받아 CAD로 구현해요.</p>
          <ol className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((f, i) => (
              <li key={f.title} className="bg-paper p-6">
                <p className="font-mono text-2xl font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-lg font-bold">{f.title}</p>
                <p className="mt-1 text-ink/70">{f.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-col gap-1 border border-dashed border-accent px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
            <span className="label font-bold text-accent">+ Bonus</span>
            <p>
              <strong>난이도별 주문은행</strong>에서 주문을 골라 더 해오면 <strong>추가 온도!</strong>{" "}
              <span className="text-ink/60">부원투표로도 추가 온도가 붙어요.</span>
            </p>
          </div>

          <p className="label mt-12 text-ink/50">Results · 이렇게 나왔어요</p>
          <PhotoGrid photos={orderPhotos} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </section>

        {/* 트랙 1: 프로젝트 */}
        <section>
          <SectionTitle no="02" en="Track 1" title="프로젝트" />
          <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-2xl font-extrabold">만들고 싶은 건 뭐든.</p>
              <p className="mt-2 text-ink/70">직접 설계하고 직접 만드는 다양한 창작 활동</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["로봇", "굿즈", "프로그램", "앱"].map((t) => (
                  <li key={t} className="border border-ink px-4 py-2 font-semibold">{t}</li>
                ))}
                <li className="px-2 py-2 text-ink/60">등</li>
              </ul>
            </div>
            <ul className="space-y-3 border-t border-ink pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <li><span className="font-bold text-accent">+</span> <strong>다이소해킹</strong> · 5,000원으로 다이소 물건에 새 기능 달기</li>
              <li><span className="font-bold text-accent">+</span> <strong>CADBEE</strong> 같은 교내 이벤트</li>
            </ul>
          </div>
          <PhotoGrid photos={projectPhotos} cols="sm:grid-cols-3" />
        </section>

        {/* 트랙 2: 대외 */}
        <section>
          <SectionTitle no="03" en="Track 2 · 예정" title="대외 활동" />
          <ul className="border-t border-ink">
            {["공모전 · 대회", "축제 현장 제작", "재능기부 (역설계)", "선배 초청 · 타교 교류"].map((t) => (
              <li key={t} className="border-b border-ink/15 py-4 text-lg font-medium">{t}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/60">
            <span className="label mr-2 text-accent">Base</span>모든 트랙의 공통 기반 — 모의주문 + CAD · AI 스터디
          </p>
        </section>

        {/* 작품 게시판 (2단계) */}
        <section>
          <SectionTitle no="04" en="Gallery" title="작품 게시판" />
          <ComingSoon message="운영진이 로그인해서 작품을 하나씩 올릴 수 있게 준비 중이에요." />
        </section>
      </div>
    </>
  );
}

function PhotoGrid({ photos, cols }: { photos: { src: string; alt: string }[]; cols: string }) {
  return (
    <div className={`mt-4 grid gap-px border border-ink bg-ink ${cols}`}>
      {photos.map((p) => (
        <figure key={p.src} className="bg-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={p.alt} className="aspect-[4/3] w-full object-cover" />
          <figcaption className="border-t border-ink/15 px-3 py-2 text-sm text-ink/70">{p.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
