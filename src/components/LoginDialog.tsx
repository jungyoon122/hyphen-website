"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

// 로그인하지 않고 부원 전용 메뉴를 누르면 뜨는 팝업
export default function LoginDialog({ next, onClose }: { next: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);

  const query = `?next=${encodeURIComponent(next)}`;
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()} // 바깥을 누르면 닫혀요
      aria-labelledby="login-dialog-title"
      className="m-auto w-[min(26rem,calc(100vw-2rem))] border border-t-4 border-ink border-t-accent bg-paper text-ink backdrop:bg-black/50"
    >
      <div className="p-7">
        <p className="label text-accent">Members only</p>
        <h2 id="login-dialog-title" className="mt-3 text-2xl font-extrabold tracking-tight">로그인이 필요한 기능입니다</h2>
        <p className="mt-3 leading-relaxed text-ink/70">부원 전용 메뉴예요. 부원이라면 로그인하거나 부원 코드로 가입해 주세요.</p>
        <div className="mt-7 grid grid-cols-2 gap-3 text-center font-bold">
          <Link href={`/login${query}`} onClick={onClose} className="bg-brand py-3.5 text-white hover:bg-brand-dark">로그인</Link>
          <Link href={`/signup${query}`} onClick={onClose} className="border border-ink/30 py-3.5 hover:bg-ink hover:text-paper">부원 가입</Link>
        </div>
        <button type="button" onClick={onClose} className="mt-4 w-full cursor-pointer py-2 text-sm font-semibold text-ink/60 hover:text-ink">닫기</button>
      </div>
    </dialog>
  );
}
