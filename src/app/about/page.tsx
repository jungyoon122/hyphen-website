import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "소개" };

// 소개 페이지 ( /about ) — 글은 모두 임시 문구예요. 실제 내용으로 바꿔 주세요.
const goals = [
  { title: "직접 만들어 보기", text: "아이디어를 3D 모델로 그리고, 프린터로 실제 물건을 만들어 봅니다." },
  { title: "함께 배우기", text: "모두 처음이라 기초부터 같이 공부하고 서로 알려 줍니다." },
  { title: "전공과 연결하기", text: "원자력공학 공부에 도움이 되는 모형과 도구도 만들어 봅니다." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="동아리 소개" description={site.affiliation} />

      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16">
        <section className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent">ABOUT</p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">‘하이픈(-)’이라는 이름</h2>
          </div>
          <p className="border-l-2 border-brand pl-6 text-lg leading-loose text-gray-700">
            하이픈(-)은 두 단어를 하나로 이어 주는 짧은 줄입니다. 머릿속의 아이디어와 손에 잡히는 물건,
            그리고 사람과 사람을 이어 주는 동아리가 되고자 하는 뜻을 담았습니다.
            <span className="block pt-2 text-sm text-gray-400">(임시 문구 — 실제 뜻으로 바꿔 주세요)</span>
          </p>
        </section>

        <section>
          <SectionTitle title="동아리 목표" en="GOALS" />
          <ol className="grid gap-px bg-gray-200 sm:grid-cols-3">
            {goals.map((goal, i) => (
              <li key={goal.title} className="bg-white p-6 sm:p-8">
                <p className="text-3xl font-bold text-gray-300">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-lg font-bold text-gray-900">{goal.title}</p>
                <p className="mt-2 leading-relaxed text-gray-600">{goal.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SectionTitle title="정기 활동" en="ACTIVITY" />
          <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center">
            <p className="text-5xl font-bold text-brand-dark">
              2<span className="ml-1 text-xl font-semibold text-gray-700">주마다</span>
            </p>
            <p className="leading-relaxed text-gray-700">
              2주마다 한 번 모여 간단한 3D 모델을 하나씩 만듭니다. 모두 처음이기 때문에 쉬운 것부터 차근차근
              시작합니다.
            </p>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28">
          <SectionTitle title="활동 장소 · 연락처" en="CONTACT" />
          <table className="w-full border-t-2 border-gray-900 text-left">
            <tbody>
              <Row label="활동 장소" value={site.place} />
              <Row label="이메일" value={site.email} />
              <Row label="인스타그램" value={site.instagramHandle} />
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-b border-gray-200">
      <th className="w-32 bg-brand-light px-4 py-4 font-semibold text-gray-700 sm:w-40">{label}</th>
      <td className="px-4 py-4 text-gray-800">{value}</td>
    </tr>
  );
}
