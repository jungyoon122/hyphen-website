import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { nameMeaning, site } from "@/lib/site";

export const metadata: Metadata = { title: "소개" };

// 소개 페이지 ( /about ) — 인스타그램 소개 게시물 내용을 옮겼어요.
const why = [
  { title: "수업 밖에서, 직접 해보기로 했다", text: "기다리기보다 우리 손으로 만들어보는 쪽을 택했어요." },
  { title: "원자력 분야도 설계와 맞닿아 있다", text: "노심 설계, 유체 흐름 시뮬레이션 등 CAD와 연관되는 영역이 많아요." },
  {
    title: "CAD를 넘어, 직접 프린팅까지",
    text: "학과 안에는 CAD·프린팅을 직접 해볼 활동이 없었고, 교수님과 학생들도 이를 인지하고 있었어요. 그래서 학생들이 스스로 활동할 기반을 만들었습니다.",
  },
];

const rules = [
  { title: "일단 하기", text: "실력 걱정 X, 실현 걱정 X. 공유하면 결국 하게 된다" },
  { title: "일단 듣기", text: "모든 비판과 토론 허용, 할 말 할 수 있는 분위기" },
  { title: "일단 즐기기", text: "즐기지 않으면 오래 갈 수 없다" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="HY-PHEN이 뭐예요?" description={site.affiliation} />

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 md:space-y-24">
        {/* 이름의 뜻 */}
        <section>
          <SectionTitle no="01" en="Name" title="HY-PHEN이라는 이름" />
          <ol className="grid grid-cols-2 border-l border-t border-ink sm:grid-cols-5">
            {nameMeaning.map((n) => (
              <li key={n.key + n.word} className="border-b border-r border-ink px-5 py-5">
                <p className="font-mono text-2xl font-bold text-accent">{n.key}</p>
                <p className="mt-1 font-medium">{n.word}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed md:text-xl">
            CAD, AI로 직접 설계하고, 3D 프린팅·하드웨어로 직접 만드는{" "}
            <strong className="text-accent">원자력공학과 학과 첫 디자인·엔지니어링 동아리</strong>예요.
          </p>
          <dl className="mt-8 grid max-w-3xl border-t border-ink sm:grid-cols-2">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-4 sm:pr-6">
              <dt className="label text-ink/50">Started · 활동 시작</dt>
              <dd className="font-mono text-lg font-bold">2026.09</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-4 sm:border-l sm:pl-6">
              <dt className="label text-ink/50">Approved · 공식 인준</dt>
              <dd className="text-lg font-bold"><span className="font-mono">2026.11</span> 학생총회</dd>
            </div>
          </dl>
        </section>

        {/* 왜 직접 설계할까 */}
        <section>
          <SectionTitle no="02" en="Why" title="원공과 학생들이 왜 직접 설계할까?" />
          <ol className="border-t border-ink">
            {why.map((w, i) => (
              <li key={w.title} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-[80px_1fr]">
                <p className="font-mono text-2xl font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <p className="text-xl font-bold">{w.title}</p>
                  <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 철칙 */}
        <section>
          <SectionTitle no="03" en="Rules" title="몰라도 OK, 일단 해보자!" />
          <p className="-mt-2 mb-6 text-ink/70">수업은 수업대로, 만드는 건 HY-PHEN에서. 하이픈의 철칙이에요.</p>
          <ol className="grid gap-px border border-ink bg-ink sm:grid-cols-3">
            {rules.map((r, i) => (
              <li key={r.title} className="bg-paper p-6 sm:p-8">
                <p className="font-mono text-3xl font-bold text-ink/25">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-xl font-bold">{r.title}</p>
                <p className="mt-2 leading-relaxed text-ink/70">{r.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-ink/60">자유롭게 들어오고 나갈 수 있어요.</p>
        </section>

        {/* 모임·연락처 */}
        <section id="contact" className="scroll-mt-28">
          <SectionTitle no="04" en="Contact" title="정기모임 · 연락처" />
          <table className="w-full border-t border-ink text-left">
            <tbody>
              <Row label="정기모임" value={site.meeting} />
              <Row label="장소" value={site.place} note={site.placeNote} />
              <Row label="공식 인스타" value={site.instagramHandle} href={site.instagramUrl} />
              <Row label="질문" value="1:1 오픈채팅" href={site.openChatUrl} />
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}

function Row({ label, value, note, href }: { label: string; value: string; note?: string; href?: string }) {
  return (
    <tr className="border-b border-ink/15">
      <th className="w-28 bg-paper-dark px-4 py-4 font-semibold text-ink/80 sm:w-40">{label}</th>
      <td className="px-4 py-4">
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4 hover:text-accent">
            {value} ↗
          </a>
        ) : (
          value
        )}
        {note && <span className="mt-1 block text-sm text-ink/50">* {note}</span>}
      </td>
    </tr>
  );
}
