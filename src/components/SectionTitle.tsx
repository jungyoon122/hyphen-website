import Link from "next/link";

// 페이지 안의 소제목입니다. en = 위에 작게 붙는 영어 이름, no = 앞에 붙는 번호
export default function SectionTitle({ title, en, href, no }: { title: string; en?: string; href?: string; no?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between">
      <div>
        {en && (
          <p className="label text-ink/50">
            {no && <span className="mr-3 text-ink">{no}</span>}
            {en}
          </p>
        )}
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="label border-b border-ink pb-0.5 hover:text-accent">
          View all →
        </Link>
      )}
    </div>
  );
}
