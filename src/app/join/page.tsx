import type { Metadata } from "next";
import ApplyButton from "@/components/ApplyButton";
import ApplyHint from "@/components/ApplyHint";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "지원하기" };

// 신입생 페이지 ( /join ) — 글은 임시 문구예요. 실제 내용으로 바꿔 주세요.
const learnings = [
  { title: "3D 모델링", text: "Fusion 360으로 간단한 도형부터 실제 쓸 수 있는 물건까지 그려 봐요." },
  { title: "3D 프린팅 기초", text: "모델을 출력용 파일로 바꾸고, 프린터로 직접 뽑아 보는 과정을 배워요." },
  { title: "아이디어를 현실로", text: "필요한 물건을 직접 설계하고 만들어 보는 경험을 쌓아요." },
];

const timeline = [
  { when: "1~2주", what: "Fusion 360 설치, 기본 화면과 도구 익히기" },
  { when: "3~6주", what: "간단한 모델 만들기 (2주마다 하나씩)" },
  { when: "7~10주", what: "3D 프린터로 직접 출력해 보기" },
  { when: "11주~", what: "나만의 작품 만들고 사이트에 올리기" },
];

const faqs = [
  {
    q: "3D 프린팅이나 모델링 경험이 없어도 되나요?",
    a: "네! 지금 부원들도 모두 처음 시작했어요. 프로그램 설치부터 함께 합니다.",
  },
  { q: "회비가 있나요?", a: "아직 정해지지 않았어요. 정해지면 여기에 안내할게요. (임시 답변)" },
  {
    q: "노트북이 꼭 필요한가요?",
    a: "Fusion 360을 쓰려면 노트북이 있으면 좋아요. 없으면 학교 컴퓨터실을 이용하는 방법도 함께 알아봐요. (임시 답변)",
  },
  { q: "원자력공학과가 아니어도 들어갈 수 있나요?", a: "아직 정해지지 않았어요. (임시 답변)" },
  { q: "언제 지원할 수 있나요?", a: "하이픈은 상시 모집이라 언제든 지원할 수 있어요." },
];

export default function JoinPage() {
  return (
    <>
      <PageHeader title="지원하기" description="하이픈은 상시 모집 중입니다. 언제든 지원할 수 있습니다." />

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16">
        <section id="learn" className="scroll-mt-32">
          <SectionTitle title="하이픈에서 배우는 것" en="WHAT YOU LEARN" />
          <ol className="grid gap-px bg-ink/15 sm:grid-cols-3">
            {learnings.map((item, i) => (
              <li key={item.title} className="bg-paper p-6 sm:p-8">
                <p className="font-mono text-3xl font-bold text-ink/25">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-lg font-bold text-ink">{item.title}</p>
                <p className="mt-2 leading-relaxed text-ink/70">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="semester" className="scroll-mt-32">
          <SectionTitle title="한 학기 활동 흐름 (예시)" en="SEMESTER" />
          <table className="w-full border-t border-ink text-left">
            <tbody>
              {timeline.map((step) => (
                <tr key={step.when} className="border-b border-ink/15">
                  <th className="w-28 bg-paper-dark px-4 py-4 font-semibold text-ink sm:w-40">{step.when}</th>
                  <td className="px-4 py-4 text-ink">{step.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="faq" className="scroll-mt-32">
          <SectionTitle title="자주 묻는 질문" en="FAQ" />
          <div className="border-t border-ink">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-2 py-5 font-semibold text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-bold text-accent">Q</span>
                  <span className="flex-1">{faq.q}</span>
                  <span className="text-xl text-ink/50 transition group-open:rotate-45">+</span>
                </summary>
                <div className="flex gap-4 bg-paper-dark px-2 py-5 text-ink/80">
                  <span className="text-lg font-bold text-ink/40">A</span>
                  <p className="flex-1 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="apply" className="flex scroll-mt-32 flex-col items-start justify-between gap-6 bg-brand-dark px-8 py-10 text-white md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-bold">지원하기</p>
            <p className="mt-2 text-white/70">아래 버튼을 누르면 지원서(구글폼)가 새 창으로 열립니다.</p>
          </div>
          <div id="apply-button">
            <ApplyButton inverted />
          </div>
        </section>
      </div>

      <ApplyHint targetId="apply-button" />
    </>
  );
}
