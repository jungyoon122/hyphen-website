"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { supplyUrl, won } from "@/lib/supply";
import { useAuth } from "./AuthProvider";
import ComingSoon from "./ComingSoon";
import SupplyForm from "./SupplyForm";
import SupplyRequests from "./SupplyRequests";

const base = "/members/supply";

// 물품 신청 화면. 주소로 구분해서 링크로 바로 열 수 있어요.
//   (없음) 신청서 쓰기 | ?tab=mine 내 신청 | ?tab=all 들어온 신청 (운영자에게만)
export default function SupplyPanel() {
  const { profile } = useAuth();
  const param = useSearchParams().get("tab");
  const [done, setDone] = useState<{ no: string; total: number } | null>(null);
  if (!supplyUrl || !profile) return <ComingSoon message="물품 신청은 준비 중이에요." />;

  const tabs = [
    { id: "form", label: "신청서 쓰기", href: base },
    { id: "mine", label: "내 신청", href: `${base}?tab=mine` },
    ...(profile.role === "admin" ? [{ id: "all", label: "들어온 신청", href: `${base}?tab=all` }] : []),
  ];
  const tab = tabs.find((t) => t.id === param)?.id ?? "form";
  return (
    <>
      <nav aria-label="물품 신청" className={`mb-10 grid border border-ink text-center font-bold ${tabs.length === 3 ? "max-w-xl grid-cols-3" : "max-w-md grid-cols-2"}`}>
        {tabs.map((t) => (
          <Link key={t.id} href={t.href} scroll={false} aria-current={tab === t.id ? "page" : undefined} onClick={() => setDone(null)} className={`py-3.5 ${tab === t.id ? "bg-ink text-paper" : "hover:bg-paper-dark"}`}>{t.label}</Link>
        ))}
      </nav>
      {tab === "all" ? (
        <SupplyRequests key="all" kind="all" />
      ) : tab === "mine" ? (
        <SupplyRequests key="mine" kind="list" />
      ) : done ? (
        <div role="status" className="border border-ink px-6 py-14 text-center">
          <p className="text-3xl font-extrabold">제출했어요</p>
          <p className="mt-6 inline-block bg-paper-dark px-6 py-3 text-xl font-bold">접수번호 {done.no}</p>
          <p className="mt-5 text-ink/70">신청 금액 {won(done.total)}</p>
          <p className="mt-2 text-ink/70">운영진이 검토하면 &lsquo;내 신청&rsquo;에서 상태를 볼 수 있어요.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 font-bold">
            <Link href={`${base}?tab=mine`} scroll={false} onClick={() => setDone(null)} className="bg-brand px-7 py-3.5 text-white hover:bg-brand-dark">내 신청 보기</Link>
            <button type="button" onClick={() => setDone(null)} className="cursor-pointer border border-ink/30 px-7 py-3.5 hover:bg-ink hover:text-paper">하나 더 쓰기</button>
          </div>
        </div>
      ) : (
        <SupplyForm
          key={profile.id}
          profile={profile}
          onDone={(result) => {
            setDone(result);
            window.scrollTo(0, 0);
          }}
        />
      )}
    </>
  );
}
