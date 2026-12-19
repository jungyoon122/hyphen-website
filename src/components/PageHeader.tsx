// 각 페이지 맨 위의 제목 띠입니다.
export default function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <h1 className="text-3xl font-extrabold md:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-brand-light/90 md:text-lg">{description}</p>}
      </div>
    </section>
  );
}
