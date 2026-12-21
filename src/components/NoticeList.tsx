import { sampleNotices } from "@/lib/site";

// 게시판 글 목록 (메인과 게시판 페이지에서 같이 씀)
// 지금은 src/lib/site.ts 에 미리 넣어 둔 글을 보여 줘요. 2단계에서 운영자가 쓴 글로 바뀝니다.
export default function NoticeList({ limit }: { limit?: number }) {
  const notices = limit ? sampleNotices.slice(0, limit) : sampleNotices;
  return (
    <ul className="border-t border-ink">
      {notices.map((n) => (
        <li key={n.title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-ink/15 py-4 sm:grid-cols-[88px_1fr_auto]">
          <span className="label font-semibold text-ink/50">[{n.category}]</span>
          <span className="min-w-0 truncate font-medium">{n.title}</span>
          <span className="label col-start-2 text-ink/50 sm:col-start-auto">{n.date.replaceAll("-", ".")}</span>
        </li>
      ))}
    </ul>
  );
}
