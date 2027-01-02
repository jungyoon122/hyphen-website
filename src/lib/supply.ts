import { getSupabase } from "./supabase";

// 물품 신청서를 저장할 구글 Apps Script 웹 앱 주소 ( https://script.google.com/macros/s/…/exec )
// 주소를 알아도 로그인한 부원이 아니면 저장하거나 볼 수 없어서 공개돼도 괜찮아요.
// 비어 있으면 메뉴에 "준비 중"으로 보여요. 저장하는 코드는 google/supply-sheet.gs
export const supplyUrl: string = "https://script.google.com/macros/s/AKfycbyqIYBW48SGtc6W3ImRez55amfXVLn6FT2Owqq9_0v-9aPo7GwNIEpnjL8nx7ET39sK/exec";

// 아래 세 목록은 google/supply-sheet.gs 와 똑같아야 해요
export const categories = ["필라멘트", "레진", "프린터 부품·소모품", "전자부품", "하드웨어(볼트·베어링 등)", "공구", "소프트웨어·라이선스", "기타"];
export const projectTypes = ["개인 프로젝트", "팀 프로젝트", "동아리 공용 (장비·소모품)", "대회·전시 출품", "기타"];
export const deliveries = ["회장에게 수령", "본인수령", "과방수령"];
export const SELF = "본인수령"; // 이 방법을 고르면 주소를 받아요
export const MAX_ITEMS = 30;

export const won = (n: number) => `${Math.round(n || 0).toLocaleString("ko-KR")}원`;

export type SupplyRequest = {
  no: string;
  date: string;
  project: string;
  status: string;
  total: number;
  delivery: string;
  items: { name: string; qty: number }[];
  name?: string; // 신청한 사람 (운영자에게만 와요)
  url?: string; // 구글 시트의 그 줄 (운영자에게만 와요)
};

// 신청한 사람에게 그대로 보여 줄 수 있는 오류
export class SupplyError extends Error {}

async function call<T>(action: "submit" | "list" | "all", data?: object): Promise<T> {
  const { data: auth } = await getSupabase().auth.getSession();
  if (!auth.session) throw new SupplyError("로그인이 끝났어요. 다시 로그인해 주세요.");
  // Apps Script는 글자(text/plain)로 보내야 다른 사이트의 요청을 받아 줘요
  const res = await fetch(supplyUrl, { method: "POST", body: JSON.stringify({ token: auth.session.access_token, action, data }) });
  const result = await res.json();
  if (!result.ok) throw new SupplyError(result.message);
  return result as T;
}

export const submitSupply = (data: object) => call<{ no: string; total: number }>("submit", data);
export type SupplyList = { requests: SupplyRequest[]; sheetUrl?: string };
export const loadSupplies = (kind: "list" | "all") => call<SupplyList>(kind);
