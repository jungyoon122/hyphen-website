// 부원 전용 표시. 로그인하면 열린 자물쇠로 바뀌어요.
export default function LockIcon({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 14 16" className="h-4 w-3.5 shrink-0" aria-hidden>
      <path d={open ? "M3 7V1.5h8V4" : "M3 7V1.5h8V7"} fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M0 7h14v9H0z" fill="currentColor" />
    </svg>
  );
}
