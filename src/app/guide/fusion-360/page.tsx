import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "Fusion 360 설치 가이드" };

// Fusion 360 설치 가이드 ( /guide/fusion-360 )
// 내용 원본: 노션 "HY-PHEN Fusion 교육용 설치 가이드" (2026년 12월 27일 기준)
// 오토데스크 화면이 바뀌면 글과 캡처(public/images/guide/fusion/)를 같이 고쳐 주세요.
// 아래 GUIDE_DATE 날짜도 함께 바꿔 주세요.

const GUIDE_DATE = "2026년 12월 27일 기준";
const IMG = "/images/guide/fusion";

// ───── 화면에 쓰는 작은 도구들 ─────

// 굵은 글씨 (화면의 버튼·메뉴 이름)
function B({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-ink">{children}</strong>;
}

// 바깥 사이트로 가는 링크 (새 탭에서 열림)
function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="border-b border-accent text-accent hover:text-ink">
      {children}
    </a>
  );
}

type Figure = { src: string; width: number; height: number; caption: string };

type Item = {
  no: string; // "1-1" 같은 번호
  text: ReactNode;
  figure?: Figure;
  table?: [string, ReactNode][]; // [입력란, 입력할 값]
  placeholder?: string; // 아직 캡처가 없을 때 비워 둘 자리
};

type Step = { no: number; title: string; en: string; intro?: ReactNode; items: Item[]; note?: ReactNode };

// ───── 시작 전 준비 ─────

const specs: [string, string, string][] = [
  ["운영체제", "Windows 11 24H2 이상", "macOS 15 이상"],
  ["프로세서", "Intel 8세대 Core i3 또는 AMD Ryzen 3000 이상", "Apple M1 이상 (Intel Mac은 2027년 3월 말 이전 버전까지)"],
  ["메모리", "8GB", "8GB"],
  ["설치 공간", "8.5GB", "8.5GB"],
];

// ───── 1~5단계 ─────

const steps: Step[] = [
  {
    no: 1,
    title: "교육용 페이지에서 Fusion 선택",
    en: "STEP 1",
    intro: "반드시 교육용 페이지에서 시작하세요. 일반 제품 페이지에서 받으면 30일 체험판이 될 수 있습니다.",
    items: [
      {
        no: "1-1",
        text: (
          <>
            <Ext href="https://www.autodesk.com/kr/education/edu-software/overview">Autodesk 교육용 제품 페이지</Ext>에
            접속합니다. Autodesk 계정이 이미 있다면 오른쪽 위 <B>로그인</B>부터 합니다.
          </>
        ),
      },
      {
        no: "1-2",
        text: (
          <>
            <B>Fusion</B> 카드에서 <B>선택</B>을 누릅니다.
          </>
        ),
        figure: { src: `${IMG}/fig-01.png`, width: 1025, height: 555, caption: "그림 1. Fusion 카드의 선택 버튼" },
      },
      {
        no: "1-3",
        text: (
          <>
            플랜 화면에서 <B>학생</B> 카드의 <B>선택</B>을 누릅니다. 교사나 학교 IT 관리자를 고르지 않도록 주의하세요.
          </>
        ),
        figure: { src: `${IMG}/fig-02.png`, width: 1025, height: 715, caption: "그림 2. 학생 플랜 선택" },
      },
      {
        no: "1-4",
        text: (
          <>
            학생 확인이 필요하다는 안내 창이 뜨면 <B>계속</B>을 누릅니다.
          </>
        ),
        figure: { src: `${IMG}/fig-03.png`, width: 640, height: 310, caption: "그림 3. 안내 창의 계속 버튼" },
      },
    ],
  },
  {
    no: 2,
    title: "이메일 입력",
    en: "STEP 2",
    items: [
      {
        no: "2-1",
        text: (
          <>
            <B>이메일 주소</B>와 <B>이메일 주소 확인</B>에 같은 주소를 입력합니다. 이 주소가 앞으로 Fusion 로그인에
            쓰입니다.
          </>
        ),
        figure: { src: `${IMG}/fig-04.png`, width: 950, height: 402, caption: "그림 4. 이메일 입력란" },
      },
      {
        no: "2-2",
        text: (
          <>
            개인정보 처리방침을 읽고 동의란에 체크한 뒤 <B>계속</B>을 누릅니다.
          </>
        ),
        figure: {
          src: `${IMG}/fig-05.png`,
          width: 950,
          height: 470,
          caption: "그림 5. 동의 체크와 계속 버튼, 이어지는 3번과 4번 항목",
        },
      },
    ],
  },
  {
    no: 3,
    title: "학교 정보와 학생 인증",
    en: "STEP 3",
    intro: (
      <>
        이름을 <B>재학증명서와 똑같이</B> 쓰는 것이 가장 중요합니다. 교육 기관 항목은 계속을 누르면 수정할 수 없으니
        누르기 전에 다시 확인하세요.
      </>
    ),
    items: [
      {
        no: "3-1",
        text: (
          <>
            <B>고객 정보</B>에 초록색 체크가 뜨면 <B>교육 기관</B> 항목이 열립니다. 국가는 <B>한국</B>, 주소는{" "}
            <B>왕십리로 222 한양대학교</B>로 입력합니다.
          </>
        ),
        figure: { src: `${IMG}/fig-06.png`, width: 1180, height: 618, caption: "그림 6. 국가와 학교 주소" },
      },
      {
        no: "3-2",
        text: "이어서 아래 값을 입력합니다. 졸업 날짜는 본인의 졸업 예정 연월로 고릅니다.",
        table: [
          ["구/군/시", "성동구"],
          ["우편 번호", "04763"],
          ["기관 유형", "대학교/고등교육"],
          ["교육 기관 이름", "한양대학교 (Seoul)"],
          ["학교 웹 사이트", "https://www.hanyang.ac.kr"],
          ["졸업 날짜", "본인 졸업 예정 연월"],
        ],
        figure: { src: `${IMG}/fig-07.png`, width: 1180, height: 830, caption: "그림 7. 학교 정보와 졸업 날짜" },
      },
      {
        no: "3-3",
        text: (
          <>
            나머지 입력란도 채우고 정보가 맞는지 확인합니다. 확인란에 체크한 뒤 <B>계속</B>을 누릅니다.
          </>
        ),
        figure: { src: `${IMG}/fig-08.png`, width: 1180, height: 405, caption: "그림 8. 정보 확인란과 계속 버튼" },
      },
      {
        no: "3-4",
        text: (
          <>
            <B>교육용 권한 확인</B> 항목까지 마친 뒤 오른쪽의 <B>제출</B>을 누릅니다.
          </>
        ),
      },
      {
        no: "3-5",
        text: "추가 서류를 요청받으면 재학증명서를 올립니다. 업로드 기한은 14일입니다. 합격통지서는 인정되지 않습니다.",
      },
      { no: "3-6", text: "이메일 인증 메일이 오면 링크를 눌러 계정 설정을 마칩니다." },
      { no: "3-7", text: "인증 결과 메일을 기다립니다. 심사는 인증 대행사 SheerID가 맡습니다." },
    ],
  },
  {
    no: 4,
    title: "다운로드와 설치",
    en: "STEP 4",
    intro: "승인 메일을 받은 다음에 진행합니다.",
    items: [
      {
        no: "4-1",
        text: (
          <>
            <Ext href="https://manage.autodesk.com/products">Autodesk 계정의 제품 페이지</Ext>에 접속해 가입한 이메일로
            로그인합니다. 영어 화면이면 이메일을 넣고 <B>Next</B>를 누릅니다.
          </>
        ),
        figure: { src: `${IMG}/fig-09.png`, width: 640, height: 620, caption: "그림 9. 로그인 화면" },
      },
      {
        no: "4-2",
        text: (
          <>
            <B>제품 및 서비스</B> 목록에서 <B>Fusion</B>을 찾아 다운로드 버튼을 누릅니다.
          </>
        ),
        figure: {
          src: `${IMG}/fig-10.png`,
          width: 1280,
          height: 720,
          caption: "그림 10. 제품 및 서비스의 Fusion 다운로드 버튼",
        },
      },
      { no: "4-3", text: "받은 파일을 실행합니다. Windows는 .exe, Mac은 .dmg 파일입니다." },
      { no: "4-4", text: "화면 안내에 따라 설치를 마칩니다. 설치 중에는 인터넷 연결을 유지하세요." },
    ],
  },
  {
    no: 5,
    title: "첫 실행과 라이선스 확인",
    en: "STEP 5",
    items: [
      {
        no: "5-1",
        text: (
          <>
            Fusion을 실행하고 같은 이메일로 로그인합니다. 브라우저에서 로그인한 뒤 <B>제품으로 이동</B>을 눌러야 할 수
            있습니다.
          </>
        ),
      },
      { no: "5-2", text: "허브(팀)를 만들라는 안내가 나오면 새로 만듭니다. 설계 파일이 저장되는 공간입니다." },
      {
        no: "5-3",
        text: (
          <>
            관심 분야와 단위를 고르는 창에서 단위는 <B>mm</B>로 두고 <B>Get Started</B>를 누릅니다.
          </>
        ),
      },
      {
        no: "5-4",
        text: "화면 왼쪽 위 제목 표시줄에 교육용(Education License) 표시가 있는지 확인합니다.",
        figure: {
          src: `${IMG}/fig-11.png`,
          width: 1280,
          height: 749,
          caption: "그림 11. 제목 표시줄의 교육용 라이선스 표시",
        },
      },
    ],
    note: "교육용 라이선스는 학습 목적으로만 쓸 수 있습니다. 돈을 받는 제작이나 외부 의뢰 작업에는 사용할 수 없습니다.",
  },
];

// ───── 막힐 때 ─────

const troubles: { q: string; a: ReactNode }[] = [
  {
    q: "인증 메일이 안 와요.",
    a: "10분 기다린 뒤 스팸함을 확인합니다. 없으면 다시 로그인해 메일을 재전송합니다.",
  },
  {
    q: "학교가 목록에 없어요.",
    a: "고등 교육을 골랐는지 확인합니다. 그래도 없으면 “해당 학교를 찾을 수 없습니까?”로 등록을 요청합니다. 7일 이상 걸릴 수 있습니다.",
  },
  {
    q: "서류가 반려됐어요.",
    a: "이름이 신청서와 같은지, 현재 학기 날짜가 있는지 확인합니다.",
  },
  {
    q: "72시간이 지나도 답이 없어요.",
    a: (
      <>
        <Ext href="https://verify.sheerid.com/autodesk-student-faq/">SheerID 학생 FAQ</Ext>의 Help Center로 문의합니다.
      </>
    ),
  },
  {
    q: "Fusion에 체험판으로 표시돼요.",
    a: "로그인한 이메일이 인증받은 주소인지 확인하고, 1단계에서 Fusion을 신청했는지 다시 봅니다.",
  },
  {
    q: "1년 뒤 만료 안내가 왔어요.",
    a: "만료 30일 전에 메일이 옵니다. 만료 전에 갱신합니다.",
  },
];

const sources: [string, string][] = [
  ["Autodesk 학생으로 시작하기", "https://www.autodesk.com/kr/support/account/education/students-educators/get-started"],
  ["Autodesk 교육용 플랜 학생 안내서", "https://www.autodesk.com/kr/support/account/education/students-educators/students-guide"],
  ["Autodesk 제품 설치 안내", "https://www.autodesk.com/kr/support/account/education/students-educators/install"],
  ["Fusion 첫 실행 안내(영문)", "https://help.autodesk.com/cloudhelp/ENU/Fusion-GetStarted/files/GS-START-FUSION-AND-WEB-CLIENT.htm"],
  ["SheerID 학생 FAQ(영문)", "https://verify.sheerid.com/autodesk-student-faq/"],
];

export default function Fusion360GuidePage() {
  return (
    <>
      <PageHeader
        title="Fusion 360 설치 가이드"
        description="Fusion(옛 이름 Fusion 360)은 학생 인증을 받으면 1년간 무료이고, 재학 중에는 매년 갱신할 수 있습니다."
        parent={{ href: "/guide", label: "자료실" }}
      />

      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 [&>*]:max-w-4xl">
        <div className="border-l-4 border-accent bg-paper-dark px-6 py-4 text-sm leading-relaxed text-ink/80">
          <p className="label text-ink/50">{GUIDE_DATE}</p>
          <p className="mt-2">
            인증에 <B>최대 48시간</B>이 걸릴 수 있으니 첫 활동 며칠 전에 신청하세요. 오토데스크 화면은 자주 바뀝니다.
            설명과 조금 다르면 비슷한 버튼을 찾아 눌러 주세요.
          </p>
        </div>

        {/* 시작 전 준비 */}
        <section>
          <SectionTitle title="시작 전 준비" en="BEFORE YOU START" />
          <ul className="space-y-3 leading-relaxed text-ink/80">
            <li className="flex gap-3">
              <span className="font-bold text-accent">—</span>
              <span className="flex-1">
                <B>학교 이메일(@hanyang.ac.kr)</B>. 인증 메일을 바로 열 수 있어야 합니다.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-accent">—</span>
              <span className="flex-1">
                <B>재학증명서 PDF</B>. 추가 서류를 요청받을 때 씁니다. 이름, 학교명, 현재 학기 날짜가 보여야 합니다.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-accent">—</span>
              <span className="flex-1">아래 사양을 만족하는 컴퓨터.</span>
            </li>
          </ul>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[520px] border-t border-ink text-left text-sm">
              <thead>
                <tr className="border-b border-ink/15 bg-paper-dark">
                  <th className="px-4 py-3 font-semibold text-ink/80">항목</th>
                  <th className="px-4 py-3 font-semibold text-ink/80">Windows 최소</th>
                  <th className="px-4 py-3 font-semibold text-ink/80">Mac 최소</th>
                </tr>
              </thead>
              <tbody>
                {specs.map(([label, win, mac]) => (
                  <tr key={label} className="border-b border-ink/15">
                    <th className="w-28 px-4 py-3 font-semibold text-ink/80">{label}</th>
                    <td className="px-4 py-3 text-ink">{win}</td>
                    <td className="px-4 py-3 text-ink">{mac}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink/60">
            Windows 10은 지원 목록에 없습니다. 출처:{" "}
            <Ext href="https://www.autodesk.com/kr/support/technical/article/caas/sfdcarticles/sfdcarticles/KOR/System-requirements-for-Autodesk-Fusion-360.html">
              Autodesk 시스템 요구사항
            </Ext>{" "}
            (2026년 10월 20일)
          </p>
        </section>

        {/* 1~5단계 */}
        {steps.map((step) => (
          <section key={step.no}>
            <SectionTitle title={`${step.no}단계. ${step.title}`} en={step.en} />
            {step.intro && <p className="mb-8 leading-relaxed text-ink/80">{step.intro}</p>}
            <ol className="space-y-12">
              {step.items.map((item) => (
                <li key={item.no} className="grid gap-4 md:grid-cols-[64px_1fr]">
                  <p className="font-mono text-2xl font-bold text-accent">{item.no}</p>
                  <div>
                    <p className="leading-relaxed text-ink/80">{item.text}</p>
                    {item.table && <ValueTable rows={item.table} />}
                    {item.figure && <GuideFigure figure={item.figure} />}
                    {item.placeholder && <ImagePlaceholder label={item.placeholder} className="mt-4" />}
                  </div>
                </li>
              ))}
            </ol>
            {step.note && (
              <p className="mt-10 border-l-4 border-ink bg-paper-dark px-6 py-4 text-sm leading-relaxed text-ink">
                {step.note}
              </p>
            )}
          </section>
        ))}

        {/* 막힐 때 */}
        <section>
          <SectionTitle title="막힐 때" en="TROUBLESHOOTING" />
          <div className="border-t border-ink">
            {troubles.map((t) => (
              <details key={t.q} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-2 py-5 font-semibold text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-bold text-accent">Q</span>
                  <span className="flex-1">{t.q}</span>
                  <span className="text-xl text-ink/50 transition group-open:rotate-45">+</span>
                </summary>
                <div className="flex gap-4 bg-paper-dark px-2 py-5 text-ink/80">
                  <span className="text-lg font-bold text-ink/40">A</span>
                  <p className="flex-1 leading-relaxed">{t.a}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-ink/80">
            그래도 안 되면 오류 화면을 캡처해 HY-PHEN 단톡방에 올려 주세요. <B>비밀번호나 인증 코드는 가리고</B>{" "}
            올립니다.
          </p>
        </section>

        {/* 출처 */}
        <section>
          <SectionTitle title="출처" en="SOURCES" />
          <ul className="space-y-2 text-sm">
            {sources.map(([label, href]) => (
              <li key={href}>
                <Ext href={href}>{label}</Ext>
              </li>
            ))}
          </ul>
        </section>

        <Link href="/guide" className="inline-flex border border-ink/25 px-6 py-3 font-semibold text-ink hover:border-ink hover:text-accent">
          목록으로
        </Link>
      </div>
    </>
  );
}

// 캡처 사진 + 그림 설명
function GuideFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="mt-4">
      <Image
        src={figure.src}
        alt={figure.caption}
        width={figure.width}
        height={figure.height}
        sizes="(min-width: 768px) 832px, 100vw"
        className="h-auto w-full border border-ink/25 bg-white"
      />
      <figcaption className="mt-2 text-sm text-ink/60">{figure.caption}</figcaption>
    </figure>
  );
}

// "입력란 | 입력할 값" 표
function ValueTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <table className="mt-4 w-full border-t border-ink text-left text-sm">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className="border-b border-ink/15">
            <th className="w-32 bg-paper-dark px-4 py-3 font-semibold text-ink/80 sm:w-40">{label}</th>
            <td className="px-4 py-3 text-ink">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
