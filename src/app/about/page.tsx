import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "소개" };

// 소개 페이지 ( /about ) — 글은 모두 임시 문구예요. 실제 내용으로 바꿔 주세요.
export default function AboutPage() {
  const goals = [
    { icon: "✏️", title: "직접 만들어 보기", text: "아이디어를 3D 모델로 그리고, 프린터로 실제 물건을 만들어 봅니다." },
    { icon: "🤝", title: "함께 배우기", text: "모두 처음이라 기초부터 같이 공부하고 서로 알려 줍니다." },
    { icon: "⚛️", title: "전공과 연결하기", text: "원자력공학 공부에 도움이 되는 모형과 도구도 만들어 볼 거예요." },
  ];

  return (
    <>
      <PageHeader title="하이픈 소개" description={site.affiliation} />

      <div className="mx-auto max-w-4xl space-y-16 px-5 py-14">
        <section>
          <h2 className="text-2xl font-extrabold text-brand">‘하이픈(-)’이라는 이름</h2>
          <p className="mt-4 leading-relaxed text-gray-700">
            하이픈(-)은 두 단어를 하나로 이어 주는 짧은 줄이에요. 머릿속의 아이디어와 손에 잡히는 물건,
            그리고 처음 만난 사람과 사람을 이어 주는 동아리가 되고 싶다는 뜻을 담았습니다.
            <span className="text-gray-400"> (임시 문구 — 실제 뜻으로 바꿔 주세요)</span>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">동아리 목표</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {goals.map((goal) => (
              <div key={goal.title} className="rounded-2xl bg-brand-light p-6">
                <p className="text-3xl">{goal.icon}</p>
                <p className="mt-3 font-bold text-brand-dark">{goal.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{goal.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">정기 활동</h2>
          <div className="mt-6 flex items-center gap-6 rounded-2xl border border-gray-200 p-6">
            <p className="shrink-0 text-4xl font-extrabold text-accent">2주</p>
            <p className="leading-relaxed text-gray-700">
              2주마다 한 번 모여 간단한 3D 모델을 하나씩 만들어요. 모두 처음이라 쉬운 것부터 차근차근
              시작합니다.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">활동 장소 · 연락처</h2>
          <dl className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200">
            <Row label="활동 장소" value={site.place} />
            <Row label="이메일" value={site.email} />
            <Row label="인스타그램" value={site.instagramHandle} />
          </dl>
        </section>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 p-4 sm:flex-row sm:gap-6">
      <dt className="w-28 shrink-0 font-bold text-gray-500">{label}</dt>
      <dd className="text-gray-800">{value}</dd>
    </div>
  );
}
