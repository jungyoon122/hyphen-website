import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "지원하기" };

// 지원하기 페이지 ( /join ) — 인스타그램 모집 게시물 내용을 옮겼어요.
const welcome = ["CAD를 처음 접하는 분도, 이미 익숙한 분도", "관심 있는 선배 · 학우 누구나", "상시 모집"];

const flow = [
  { when: "매주", what: "모의주문 주제 공개 → 각자 Fusion 360으로 설계 · 제작" },
  { when: "2주마다", what: "목요일 정기모임에서 결과물 리뷰 · 부원투표" },
  { when: "틈틈이", what: "프로젝트(로봇 · 굿즈 · 프로그램 · 앱), CAD · AI 스터디" },
  { when: "학기 말", what: "모은 온도가 가장 높은 사람부터 상품" },
];

const faqs = [
  { q: "CAD 하나도 몰라도 돼요?", a: "네, 몰라도 OK예요. CAD를 처음 접하는 분도 환영해요. 일단 해보면서 같이 배워요." },
  {
    q: "원공이라고 원자로만 그리란 법 있나요?",
    a: "없어요! 로봇, 굿즈, 프로그램, 앱처럼 만들고 싶은 건 뭐든 만들어요. 물론 노심 설계처럼 원자력과 맞닿은 설계도 있어요.",
  },
  { q: "3D 프린터 써보고 싶은데 어떻게 하나요?", a: "교내 FABLAB 3D 프린터로 직접 출력해 봐요. 자세한 방법은 오픈채팅으로 물어봐 주세요." },
  { q: "회비가 있나요?", a: `회비는 ${site.fee}이에요.` },
  { q: "언제, 어디서 모이나요?", a: `${site.meeting}, ${site.place}에서 모여요. (${site.placeNote})` },
  { q: "선배나 다른 학우도 들어갈 수 있나요?", a: "네, 관심 있는 선배 · 학우 누구나 환영해요. 자유롭게 들어오고 나갈 수 있어요." },
  { q: "언제 지원할 수 있나요?", a: "상시 모집이라 언제든 지원할 수 있어요." },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader title="지원하기" description="아이디어를 공유해주세요. 만드는 건 같이 합니다." />

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 md:space-y-24">
        <section className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionTitle no="01" en="Welcome" title="이런 분 환영해요" />
            <ul className="border-t border-ink">
              {welcome.map((w) => (
                <li key={w} className="flex items-center gap-4 border-b border-ink/15 py-4 text-lg font-medium">
                  <span className="h-0.5 w-4 bg-accent" aria-hidden />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle no="02" en="Meeting" title="모임 안내" />
            <table className="w-full border-t border-ink text-left">
              <tbody>
                <Row label="정기모임" value={site.meeting} />
                <Row label="장소" value={site.place} note={site.placeNote} />
                <Row label="회비" value={site.fee} />
                <Row label="모집" value="상시 모집" />
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <SectionTitle no="03" en="Flow" title="이렇게 활동해요" />
          <table className="w-full border-t border-ink text-left">
            <tbody>
              {flow.map((step) => (
                <Row key={step.when} label={step.when} value={step.what} />
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <SectionTitle no="04" en="FAQ" title="자주 묻는 질문" />
          <div className="border-t border-ink">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-2 py-5 font-semibold hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-lg font-bold text-accent">Q</span>
                  <span className="flex-1">{faq.q}</span>
                  <span className="text-xl text-ink/50 transition group-open:rotate-45">+</span>
                </summary>
                <div className="flex gap-4 bg-paper-dark px-2 py-5 text-ink/80">
                  <span className="font-mono text-lg font-bold text-ink/40">A</span>
                  <p className="flex-1 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 지원 방법: 신청서 링크가 생기면 site.applyUrl 에 넣으면 버튼이 바로 연결돼요 */}
        <section id="apply" className="scroll-mt-28 grid gap-px border border-ink bg-ink md:grid-cols-2">
          <div className="bg-brand-dark p-8 text-white md:p-10">
            <p className="label text-white/60">Apply</p>
            <p className="mt-3 text-2xl font-extrabold">동아리 가입 신청서</p>
            {site.applyUrl ? (
              <a href={site.applyUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-6 bg-white px-7 py-4 font-bold text-brand-dark hover:bg-brand-light">
                신청서 작성하기 <span aria-hidden>↗</span>
              </a>
            ) : (
              <p className="mt-4 text-white/70">신청서 링크를 준비하고 있어요. 그동안은 오른쪽 오픈채팅으로 말씀해 주세요.</p>
            )}
          </div>
          <div className="bg-paper p-8 md:p-10">
            <p className="label text-ink/50">Question</p>
            <p className="mt-3 text-2xl font-extrabold">궁금한 건 1:1로</p>
            <p className="mt-2 text-ink/70">질문용 오픈채팅과 공식 인스타그램으로 언제든 물어보세요.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={site.openChatUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-6 bg-brand px-7 py-4 font-bold text-white hover:bg-brand-dark">
                오픈채팅 <span aria-hidden>↗</span>
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-6 border border-ink px-7 py-4 font-bold hover:bg-ink hover:text-paper">
                {site.instagramHandle} <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function Row({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <tr className="border-b border-ink/15">
      <th className="w-28 bg-paper-dark px-4 py-4 font-semibold text-ink/80 sm:w-36">{label}</th>
      <td className="px-4 py-4">
        {value}
        {note && <span className="mt-1 block text-sm text-ink/50">* {note}</span>}
      </td>
    </tr>
  );
}
