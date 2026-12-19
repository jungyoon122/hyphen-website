import Link from "next/link";

// 페이지 안의 소제목입니다. en = 위에 작게 붙는 영어 이름
export default function SectionTitle({ title, en, href }: { title: string; en?: string; href?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between border-b border-gray-900 pb-3">
      <div>
        {en && <p className="text-xs font-semibold tracking-[0.2em] text-accent">{en}</p>}
        <h2 className="mt-1 text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="text-sm text-gray-500 hover:text-brand">
          더보기 +
        </Link>
      )}
    </div>
  );
}
