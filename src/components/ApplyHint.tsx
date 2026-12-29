"use client";

import { useEffect, useState } from "react";

// 지원하기 페이지( /join ) 아래쪽에 뜨는 작은 안내.
// 지원 버튼이 화면에 보일 때까지만 떠 있고, 누르면 버튼 위치까지 내려가요.
// targetId = 지원 버튼을 감싼 칸의 id
export default function ApplyHint({ targetId }: { targetId: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      // 버튼이 보이거나 이미 지나쳤으면 안내를 끄고, 다시 띄우지 않아요
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        setShow(false);
        observer.disconnect();
      } else {
        setShow(true);
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  if (!show) return null;

  function scrollToButton() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(targetId)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  return (
    <button
      type="button"
      onClick={scrollToButton}
      className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 cursor-pointer items-center gap-4 whitespace-nowrap border border-white/50 bg-brand px-6 py-4 font-bold text-white hover:bg-brand-dark"
    >
      신입 부원 지원 폼은 아래에 있어요!
      <span aria-hidden className="motion-safe:animate-bounce">↓</span>
    </button>
  );
}
