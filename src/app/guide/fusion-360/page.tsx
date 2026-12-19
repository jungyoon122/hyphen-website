import type { Metadata } from "next";
import Link from "next/link";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Fusion 360 설치 가이드" };

// Fusion 360 설치 가이드 ( /guide/fusion-360 )
// 오토데스크 화면은 자주 바뀌니, 스크린샷을 찍을 때 글도 실제 화면에 맞게 다듬어 주세요.

const licenseSteps = [
  {
    title: "오토데스크 교육용 페이지 접속",
    text: "오토데스크(Autodesk) 교육용 소프트웨어 페이지에서 Fusion을 찾아 ‘시작하기(Get started)’를 누릅니다.",
  },
  {
    title: "오토데스크 계정 만들기",
    text: "국가, 교육 기관 역할(학생), 생년월일을 입력하고 계정을 만듭니다. 이메일은 학교 메일(@hanyang.ac.kr)을 쓰면 인증이 쉬워요.",
  },
  {
    title: "학교 정보 입력",
    text: "학교 이름에 ‘Hanyang University’를 검색해 고르고, 전공과 입학·졸업 예정 연도를 입력합니다.",
  },
  {
    title: "학생 인증",
    text: "학생임을 증명하는 서류(재학증명서 등)를 올리라는 화면이 나오면 올려 주세요. 보통 하루~며칠 안에 승인돼요.",
  },
  {
    title: "승인 후 다운로드",
    text: "승인되면 교육용 페이지에서 Fusion을 내려받을 수 있어요. 라이선스는 1년마다 다시 인증해야 해요.",
  },
];

const installSteps = {
  windows: [
    "내려받은 설치 파일(Fusion Client Downloader.exe)을 더블클릭합니다.",
    "‘이 앱이 디바이스를 변경할 수 있도록 허용하시겠어요?’가 나오면 ‘예’를 누릅니다.",
    "설치가 끝날 때까지 기다립니다. (인터넷 속도에 따라 몇 분 걸려요)",
    "Fusion이 열리면 아까 만든 오토데스크 계정으로 로그인합니다.",
  ],
  mac: [
    "내려받은 설치 파일(Fusion Client Downloader.dmg)을 엽니다.",
    "창 안의 아이콘을 더블클릭하고, ‘열기’를 누릅니다.",
    "설치가 끝날 때까지 기다립니다. (인터넷 속도에 따라 몇 분 걸려요)",
    "Fusion이 열리면 오토데스크 계정으로 로그인합니다.",
  ],
};

const troubles = [
  {
    q: "학생 인증이 거절됐어요.",
    a: "서류에 이름, 학교 이름, 날짜가 잘 보이는지 확인하고 다시 올려 보세요. 영문 재학증명서가 더 잘 통과되기도 해요.",
  },
  {
    q: "설치가 중간에 멈춰요.",
    a: "인터넷 연결을 확인하고, 설치 파일을 다시 실행해 보세요. 학교 와이파이에서 막히면 다른 네트워크로 시도해 보세요.",
  },
  {
    q: "맥에서 ‘확인되지 않은 개발자’라고 나와요.",
    a: "시스템 설정 → 개인정보 보호 및 보안에서 ‘확인 없이 열기’를 누르면 열 수 있어요.",
  },
  {
    q: "로그인했는데 무료 기간(체험판)이라고 나와요.",
    a: "학생 인증이 끝나기 전에 설치한 경우예요. 인증이 승인된 뒤 로그아웃했다가 다시 로그인해 보세요.",
  },
];

export default function Fusion360GuidePage() {
  return (
    <>
      <PageHeader
        title="Fusion 360 설치 가이드"
        description="학생은 Fusion을 무료로 쓸 수 있어요. 순서대로 따라 해 보세요."
      />

      <div className="mx-auto max-w-4xl space-y-16 px-5 py-14">
        <p className="rounded-xl bg-accent/15 p-4 text-sm text-gray-700 ring-1 ring-accent/40">
          💡 오토데스크 사이트 화면은 자주 바뀌어요. 아래 설명과 조금 다르면 비슷한 버튼을 찾아 눌러 주세요.
          막히면 동아리 단톡방에 편하게 물어보세요!
        </p>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">1. 학생 무료 라이선스 신청하기</h2>
          <ol className="mt-6 space-y-6">
            {licenseSteps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-gray-200 p-5">
                <p className="font-bold text-brand-dark">
                  <span className="mr-2 text-accent">STEP {i + 1}</span>
                  {step.title}
                </p>
                <p className="mt-2 leading-relaxed text-gray-700">{step.text}</p>
                <ImagePlaceholder label={`스크린샷 자리: ${step.title}`} className="mt-4" />
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">2. 설치하기</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <InstallCard title="🪟 윈도우" steps={installSteps.windows} />
            <InstallCard title="🍎 맥" steps={installSteps.mac} />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold text-brand">3. 자주 나는 오류와 해결법</h2>
          <div className="mt-6 space-y-3">
            {troubles.map((t) => (
              <details key={t.q} className="group rounded-xl border border-gray-200 p-4 open:bg-gray-50">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-gray-800 [&::-webkit-details-marker]:hidden">
                  <span>{t.q}</span>
                  <span className="ml-4 text-brand transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{t.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Link href="/guide" className="inline-block text-brand hover:underline">
          ← 가이드 목록으로
        </Link>
      </div>
    </>
  );
}

function InstallCard({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div className="rounded-2xl border border-gray-200 p-5">
      <p className="text-lg font-bold text-brand-dark">{title}</p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-700">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <ImagePlaceholder label={`스크린샷 자리: ${title} 설치 화면`} className="mt-4" />
    </div>
  );
}
