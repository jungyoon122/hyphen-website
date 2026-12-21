import type { Metadata } from "next";
import Link from "next/link";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";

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
        description="학생은 Fusion을 무료로 사용할 수 있습니다. 아래 순서대로 따라 해 보세요."
        parent={{ href: "/guide", label: "자료실" }}
      />

      <div className="mx-auto max-w-4xl space-y-20 px-5 py-16">
        <p className="border-l-4 border-accent bg-brand-light px-5 py-4 text-sm leading-relaxed text-gray-700">
          오토데스크 사이트 화면은 자주 바뀝니다. 아래 설명과 조금 다르면 비슷한 버튼을 찾아 눌러 주세요.
          막히는 부분은 동아리 단톡방에 질문해 주세요.
        </p>

        <section>
          <SectionTitle title="학생 무료 라이선스 신청" en="STEP 1" />
          <ol className="space-y-12">
            {licenseSteps.map((step, i) => (
              <li key={step.title} className="grid gap-4 md:grid-cols-[64px_1fr]">
                <p className="text-3xl font-bold text-brand">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <p className="text-lg font-bold text-gray-900">{step.title}</p>
                  <p className="mt-2 leading-relaxed text-gray-700">{step.text}</p>
                  <ImagePlaceholder label={`스크린샷 자리: ${step.title}`} className="mt-4" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SectionTitle title="설치하기" en="STEP 2" />
          <div className="grid gap-10 md:grid-cols-2">
            <InstallCard title="Windows" steps={installSteps.windows} />
            <InstallCard title="macOS" steps={installSteps.mac} />
          </div>
        </section>

        <section>
          <SectionTitle title="자주 나는 오류와 해결법" en="TROUBLESHOOTING" />
          <div className="border-t-2 border-gray-900">
            {troubles.map((t) => (
              <details key={t.q} className="group border-b border-gray-200">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-2 py-5 font-semibold text-gray-900 hover:text-brand [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-bold text-brand">Q</span>
                  <span className="flex-1">{t.q}</span>
                  <span className="text-gray-400 transition group-open:rotate-180">⌄</span>
                </summary>
                <div className="flex gap-4 bg-brand-light px-2 py-5 text-gray-700">
                  <span className="text-lg font-bold text-gray-400">A</span>
                  <p className="flex-1 leading-relaxed">{t.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <Link href="/guide" className="inline-flex border border-gray-300 px-6 py-3 font-semibold text-gray-800 hover:border-brand hover:text-brand">
          목록으로
        </Link>
      </div>
    </>
  );
}

function InstallCard({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div>
      <p className="border-b border-gray-300 pb-3 text-lg font-bold text-gray-900">{title}</p>
      <ol className="mt-4 space-y-3 text-gray-700">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3">
            <span className="font-bold text-brand">{i + 1}.</span>
            <span className="flex-1 leading-relaxed">{s}</span>
          </li>
        ))}
      </ol>
      <ImagePlaceholder label={`스크린샷 자리: ${title} 설치 화면`} className="mt-5" />
    </div>
  );
}
