"use client";

import { useEffect, useRef, useState } from "react";

type Result = { zonecode: string; userSelectedType: "R" | "J"; roadAddress: string; jibunAddress: string; bname: string; buildingName: string };
type PostcodeApi = { Postcode: new (options: object) => { embed: (el: HTMLElement) => void } };
declare global {
  interface Window {
    kakao?: PostcodeApi;
  }
}

let loading: Promise<PostcodeApi> | null = null;
function loadPostcode() {
  loading ??= new Promise<PostcodeApi>((resolve, reject) => {
    if (window.kakao?.Postcode) return resolve(window.kakao);
    const script = document.createElement("script");
    script.src = "https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.onload = () => (window.kakao?.Postcode ? resolve(window.kakao) : reject(new Error("postcode")));
    script.onerror = reject;
    document.head.append(script);
  }).catch((error) => {
    loading = null; // 다음에 다시 시도할 수 있게
    throw error;
  });
  return loading;
}

// 카카오 우편번호 검색. 무료이고 가입이나 키가 필요 없어요. 사용법: https://postcode.map.kakao.com/guide
// 휴대폰 앱 안의 브라우저에서도 되도록 새 창 대신 페이지 안에 펼쳐요.
export default function AddressSearch({ onPick, onFail }: { onPick: (postcode: string, address: string) => void; onFail: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onPick, onFail });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    callbacks.current = { onPick, onFail };
  });

  useEffect(() => {
    let cancelled = false;
    loadPostcode().then(
      (api) => {
        if (cancelled || !box.current) return;
        setReady(true);
        new api.Postcode({
          width: "100%",
          height: "100%",
          oncomplete: (r: Result) => {
            const extra = [r.bname, r.buildingName].filter(Boolean).join(", ");
            const address = r.userSelectedType === "J" ? r.jibunAddress : r.roadAddress + (extra ? ` (${extra})` : "");
            callbacks.current.onPick(r.zonecode, address);
          },
        }).embed(box.current);
      },
      () => !cancelled && callbacks.current.onFail(),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="border border-ink/30 bg-white">
      {!ready && <p className="p-4 text-brand-dark/70">주소 검색을 여는 중이에요…</p>}
      <div ref={box} className={ready ? "h-[460px]" : ""} />
    </div>
  );
}
