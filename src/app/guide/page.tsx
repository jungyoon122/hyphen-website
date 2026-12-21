import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionTitle from "@/components/SectionTitle";
import { guides } from "@/lib/guides";

export const metadata: Metadata = { title: "자료실" };

// 자료실 ( /guide ): 우리가 쓰는 도구 + 가이드 목록. 가이드 추가 방법은 src/lib/guides.ts 참고.
const tools = [
  { en: "DESIGN", ko: "설계", items: "Fusion 360 (주로 사용) · FreeCAD" },
  { en: "MAKE", ko: "제작", items: "교내 FABLAB 3D 프린터 · 아두이노" },
  { en: "AI", ko: "설계 학습의 동반자", items: "Claude로 설계 · 수정", note: "주력으로 활용해요. 바이브 코딩까지." },
];
export default function GuidePage() {
  return (
    <>
      <PageHeader title="자료실" description="HY-PHEN이 쓰는 도구와, 처음 쓰는 사람을 위한 사용법을 모았어요." />
      <div className="mx-auto max-w-7xl space-y-20 px-6 py-16">
        {/* 우리가 쓰는 도구 */}
        <section>
          <SectionTitle no="01" en="Tools" title="우리가 쓰는 도구" />
          <ul className="border-t border-ink">
            {tools.map((t) => (
              <li key={t.en} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-[200px_1fr]">
                <p className="label text-accent">
                  <span className="font-bold">{t.en}</span> <span className="text-ink/50">{t.ko}</span>
                </p>
                <div>
                  <p className="text-xl font-bold">{t.items}</p>
                  {t.note && <p className="mt-1 text-ink/70">{t.note}</p>}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/60">* 사용하는 장비와 도구는 활동에 맞춰 계속 발전하고 바뀔 수 있어요.</p>
        </section>

        <section>
        <SectionTitle no="02" en="Guides" title="사용 가이드" />
        <ul className="border-t border-ink">
          {guides.map((guide, i) => {
            const body = (
              <>
                <span className="w-10 font-mono text-lg font-bold text-ink/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className={`block text-lg font-bold ${guide.ready ? "text-ink" : "text-ink/40"}`}>
                    {guide.title}
                  </span>
                  <span className="mt-1 block text-ink/60">{guide.description}</span>
                </span>
                <span className={`text-sm ${guide.ready ? "font-semibold text-accent" : "text-ink/40"}`}>
                  {guide.ready ? "보기 →" : "준비 중"}
                </span>
              </>
            );
            return (
              <li key={guide.slug} className="border-b border-ink/15">
                {guide.ready ? (
                  <Link href={`/guide/${guide.slug}`} className="flex items-center gap-4 px-2 py-6 hover:bg-paper-dark">
                    {body}
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 px-2 py-6">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        </section>
      </div>
    </>
  );
}
