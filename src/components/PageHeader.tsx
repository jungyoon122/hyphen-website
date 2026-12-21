import Link from "next/link";

// 각 페이지 맨 위의 제목 영역입니다. (HOME / 페이지 이름 표시 포함)
export default function PageHeader({
  title,
  description,
  parent,
}: {
  title: string;
  description?: string;
  parent?: { href: string; label: string };
}) {
  return (
    <section className="border-b border-ink">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-8 md:pb-14 md:pt-10">
        <p className="label text-ink/50">
          <Link href="/" className="hover:text-ink">Home</Link>
          {parent && (
            <>
              <span className="mx-2">/</span>
              <Link href={parent.href} className="hover:text-ink">{parent.label}</Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="text-ink">{title}</span>
        </p>
        <h1 className="mt-8 text-4xl font-extrabold tracking-[-0.03em] md:mt-12 md:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink/70">{description}</p>}
      </div>
    </section>
  );
}
