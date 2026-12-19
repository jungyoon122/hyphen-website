import type { Metadata } from "next";
import ApplyButton from "@/components/ApplyButton";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "신입생 안내" };

// 신입생 페이지 ( /join ) — 글은 임시 문구예요. 실제 내용으로 바꿔 주세요.
const learnings = [
  { icon: "🧊", title: "3D 모델링", text: "Fusion 360으로 간단한 도형부터 실제 쓸 수 있는 물건까지 그려 봐요." },
  { icon: "🖨️", title: "3D 프린팅 기초", text: "모델을 출력용 파일로 바꾸고, 프린터로 직접 뽑아 보는 과정을 배워요." },
  { icon: "💡", title: "아이디어를 현실로", text: "필요한 물건을 직접 설계하고 만들어 보는 경험을 쌓아요." },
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
      <PageHeader title="신입생 안내" description="하이픈은 언제나 새 부원을 기다려요. 상시 모집 중!" />

      <div className="mx-auto max-w-4xl space-y-16 px-5 py-14">
        <section>
          <h2 className="text-2xl font-extrabold text-brand">하이픈에서 배우는 것</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {learnings.map((item) => (
              <div key={item.title} className="rounded-2xl bg-brand-light p-6">
                <p className="text-3xl">{item.icon}</p>
                <p className="mt-3 font-bold text-brand-dark">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">한 학기 활동 흐름 (예시)</h2>
          <ol className="mt-6 space-y-3">
            {timeline.map((step, i) => (
              <li key={step.when} className="flex items-start gap-4 rounded-xl border border-gray-200 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-bold text-brand">{step.when}</p>
                  <p className="text-gray-700">{step.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">자주 묻는 질문</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-gray-200 p-4 open:bg-gray-50">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-gray-800 [&::-webkit-details-marker]:hidden">
                  <span>Q. {faq.q}</span>
                  <span className="ml-4 text-brand transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">A. {faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-brand p-8 text-center text-white">
          <p className="text-2xl font-extrabold">함께 만들어 볼까요?</p>
          <p className="mt-2 text-brand-light/90">아래 버튼을 누르면 지원서(구글폼)가 열려요.</p>
          <ApplyButton className="mt-6" />
        </section>
      </div>
    </>
  );
}
