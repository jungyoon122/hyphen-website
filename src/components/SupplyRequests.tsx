"use client";

import { useEffect, useState } from "react";
import { loadSupplies, SupplyError, won, type SupplyList } from "@/lib/supply";

const statusStyle: Record<string, string> = {
  승인: "bg-brand text-white",
  반려: "bg-red-700 text-white",
  "구매 완료": "bg-ink text-paper",
};

// 신청 목록. kind = "list" 내 신청 | "all" 들어온 신청 (운영자에게만)
// 처리 상태는 운영진이 구글 시트에서 바꿔요.
export default function SupplyRequests({ kind }: { kind: "list" | "all" }) {
  const [data, setData] = useState<SupplyList | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    loadSupplies(kind).then(
      (result) => !cancelled && setData(result),
      (e) => !cancelled && setError(e instanceof SupplyError ? e.message : "신청 내역을 불러오지 못했어요. 잠시 후 새로고침해 주세요."),
    );
    return () => {
      cancelled = true;
    };
  }, [kind]);

  if (error) return <p role="status" className="py-10 font-semibold">{error}</p>;
  if (!data) return <p className="py-10 text-ink/60">불러오는 중이에요. 몇 초 걸릴 수 있어요…</p>;

  const waiting = data.requests.filter((r) => r.status === "검토 중").length;
  return (
    <>
      {kind === "all" && (
        <div className="mb-8 flex flex-col gap-4 bg-paper-dark p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-extrabold">검토할 신청 {waiting}건 · 전체 {data.requests.length}건</p>
            <p className="mt-1 text-sm text-ink/70">연락처와 주소는 구글 시트에서 볼 수 있어요. 처리 상태도 시트에서 바꿔 주세요. 시트에 초대된 구글 계정으로 열어야 해요.</p>
          </div>
          <a href={data.sheetUrl} target="_blank" rel="noreferrer" className="shrink-0 bg-brand px-6 py-3 text-center font-bold text-white hover:bg-brand-dark">구글 시트 열기 ↗</a>
        </div>
      )}
      {data.requests.length === 0 ? (
        <p className="py-10 text-ink/70">{kind === "all" ? "아직 들어온 신청이 없어요." : "아직 낸 신청이 없어요."}</p>
      ) : (
        <ul className="border-t border-ink">
          {data.requests.map((r) => (
            <li key={r.no} className="flex flex-col gap-4 border-b border-ink/15 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              <div className="min-w-0">
                <p className="text-lg font-extrabold"><span className="mr-2 text-sm font-semibold text-ink/60">접수번호</span>{r.no}</p>
                <dl className="mt-3 grid grid-cols-[5rem_1fr] gap-y-1.5 text-[15px] [&_dd]:min-w-0 [&_dd]:break-words [&_dt]:text-ink/60">
                  {r.name && <><dt>신청자</dt><dd className="font-bold">{r.name}</dd></>}
                  <dt>신청일</dt><dd>{r.date}</dd>
                  <dt>프로젝트</dt><dd className="font-bold">{r.project}</dd>
                  <dt>품목</dt><dd>{r.items.map((x) => `${x.name} ${x.qty}개`).join(", ")}</dd>
                  <dt>합계</dt><dd>{won(r.total)}</dd>
                  <dt>수령 방법</dt><dd>{r.delivery}</dd>
                </dl>
              </div>
              <div className="flex shrink-0 items-center gap-5 sm:flex-col sm:items-end">
                <span className={`px-4 py-2 text-sm font-bold ${statusStyle[r.status] ?? "border border-ink/30"}`}>{r.status}</span>
                {r.url && <a href={r.url} target="_blank" rel="noreferrer" className="text-sm font-bold text-accent underline underline-offset-4">시트에서 보기 ↗</a>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
