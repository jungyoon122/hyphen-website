"use client";

import { useState } from "react";
import { supplyUrl, won } from "@/lib/supply";
import { useAuth } from "./AuthProvider";
import ComingSoon from "./ComingSoon";
import MySupplies from "./MySupplies";
import SupplyForm from "./SupplyForm";

// 물품 신청 화면: 신청서 쓰기 | 내 신청
export default function SupplyPanel() {
  const { profile } = useAuth();
  const [tab, setTab] = useState<"form" | "mine">("form");
  const [done, setDone] = useState<{ no: string; total: number } | null>(null);
  if (!supplyUrl || !profile) return <ComingSoon message="물품 신청은 준비 중이에요." />;

  const open = (next: "form" | "mine") => {
    setTab(next);
    setDone(null);
  };
  return (
    <>
      <div className="mb-10 grid max-w-md grid-cols-2 border border-ink font-bold">
        {([["form", "신청서 쓰기"], ["mine", "내 신청"]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={tab === id} onClick={() => open(id)} className={`cursor-pointer py-3.5 ${tab === id ? "bg-ink text-paper" : "hover:bg-paper-dark"}`}>{label}</button>
        ))}
      </div>
      {tab === "mine" ? (
        <MySupplies />
      ) : done ? (
        <div role="status" className="border border-ink px-6 py-14 text-center">
          <p className="text-3xl font-extrabold">제출했어요</p>
          <p className="mt-6 inline-block bg-paper-dark px-6 py-3 text-xl font-bold">접수번호 {done.no}</p>
          <p className="mt-5 text-ink/70">신청 금액 {won(done.total)}</p>
          <p className="mt-2 text-ink/70">운영진이 검토하면 &lsquo;내 신청&rsquo;에서 상태를 볼 수 있어요.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 font-bold">
            <button type="button" onClick={() => open("mine")} className="cursor-pointer bg-brand px-7 py-3.5 text-white hover:bg-brand-dark">내 신청 보기</button>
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
