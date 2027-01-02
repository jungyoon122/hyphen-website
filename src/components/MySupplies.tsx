"use client";

import { useEffect, useState } from "react";
import { loadMySupplies, SupplyError, won, type SupplyRequest } from "@/lib/supply";

const statusStyle: Record<string, string> = {
  승인: "bg-brand text-white",
  반려: "bg-red-700 text-white",
  "구매 완료": "bg-ink text-paper",
};

// 내가 낸 신청과 처리 상태. 상태는 운영진이 구글 시트에서 바꿔요.
export default function MySupplies() {
  const [list, setList] = useState<SupplyRequest[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    loadMySupplies().then(
      (result) => !cancelled && setList(result),
      (e) => !cancelled && setError(e instanceof SupplyError ? e.message : "신청 내역을 불러오지 못했어요. 잠시 후 새로고침해 주세요."),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) return <p role="status" className="py-10 font-semibold">{error}</p>;
  if (!list) return <p className="py-10 text-ink/60">불러오는 중이에요. 몇 초 걸릴 수 있어요…</p>;
  if (!list.length) return <p className="py-10 text-ink/70">아직 낸 신청이 없어요.</p>;
  return (
    <ul className="border-t border-ink">
      {list.map((r) => (
        <li key={r.no} className="flex flex-col gap-3 border-b border-ink/15 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="min-w-0">
            <p className="label text-ink/60">{r.no} · {r.date}</p>
            <p className="mt-1 break-words text-lg font-bold">{r.project}</p>
            <p className="mt-1 break-words text-ink/70">{r.items.map((x) => `${x.name} ${x.qty}개`).join(", ")}</p>
            <p className="mt-1 text-sm text-ink/60">{r.delivery} · {won(r.total)}</p>
          </div>
          <span className={`shrink-0 self-start px-4 py-2 text-sm font-bold ${statusStyle[r.status] ?? "border border-ink/30"}`}>{r.status}</span>
        </li>
      ))}
    </ul>
  );
}
