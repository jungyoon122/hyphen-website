import type { Metadata } from "next";
import { site } from "@/lib/site";

// 영어 안내 (/en) — 지금은 짧은 소개 한 장만. 영어 전체 페이지는 나중에 정하기로 해요.
export const metadata: Metadata = { title: "English" };

export default function EnglishPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
      <p className="label text-ink/50">English</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">HY-PHEN</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
        HY-PHEN (Hanyang · Printing &amp; · Hardware · Engineering · Network) is the first design and engineering
        club of the Department of Nuclear Engineering at Hanyang University. We design with CAD and AI, and build
        with 3D printing and hardware. No experience needed — we recruit all year round.
      </p>
      <dl className="mt-12 grid max-w-2xl border-t border-ink sm:grid-cols-3">
        {[
          ["Started", "Sep 2026"],
          ["Meetings", "Every other Thu, 7–8 PM"],
          ["Instagram", site.instagramHandle],
        ].map(([k, v]) => (
          <div key={k} className="border-b border-ink/15 py-4 sm:pr-6">
            <dt className="label text-ink/50">{k}</dt>
            <dd className="mt-1 font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="label mt-10 text-ink/50">Full English pages are coming later.</p>
    </section>
  );
}
