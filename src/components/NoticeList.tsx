import { sampleNotices } from "@/lib/site";

// 게시판 글 목록 (메인과 게시판 페이지에서 같이 씀)
// 지금은 src/lib/site.ts 의 예시 글을 보여 줘요. 2단계에서 운영자가 쓴 글로 바뀝니다.
export default function NoticeList({ limit }: { limit?: number }) {
  const notices = limit ? sampleNotices.slice(0, limit) : sampleNotices;
  return (
    <ul>
      {notices.map((n) => (
        <li key={n.title} className="flex items-baseline gap-4 border-b border-gray-200 py-3.5">
          <span className="w-10 shrink-0 text-sm font-semibold text-accent">{n.category}</span>
          <span className="min-w-0 flex-1 truncate text-gray-900">{n.title}</span>
          <span className="shrink-0 text-sm tabular-nums text-gray-500">{n.date}</span>
        </li>
      ))}
    </ul>
  );
}
