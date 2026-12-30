"use client";

// 다크 모드 켜기/끄기 버튼.
// 누르면 <html>에 "dark" 표시를 붙였다 뗐다 하고, 브라우저에 기억해 둬서
// 다음에 와도 같은 모드로 보여요. (기억하는 코드는 layout.tsx 맨 위에 있어요)
export default function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }
  return (
    <button type="button" onClick={toggle} title="다크 모드 켜기/끄기" className={className}>
      <span className="dark:hidden">다크</span>
      <span className="hidden dark:inline">라이트</span>
    </button>
  );
}
