import Link from "next/link";

// 각 페이지 맨 위의 제목 영역입니다. (홈 > 페이지 이름 표시 포함)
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
    <section className="border-b border-gray-200 bg-brand-light">
      <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <p className="text-xs text-gray-500">
          <Link href="/" className="hover:text-brand">홈</Link>
          {parent && (
            <>
              <span className="mx-2">›</span>
              <Link href={parent.href} className="hover:text-brand">{parent.label}</Link>
            </>
          )}
          <span className="mx-2">›</span>
          <span className="text-gray-700">{title}</span>
        </p>
        <h1 className="mt-3 text-3xl font-bold text-brand-dark md:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-gray-600">{description}</p>}
      </div>
    </section>
  );
}
