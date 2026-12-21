import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-5xl font-extrabold text-accent">404</p>
      <p className="mt-4 text-ink/70">찾으시는 페이지가 없어요.</p>
      <Link href="/" className="mt-6 inline-block text-accent hover:underline">
        메인으로 돌아가기
      </Link>
    </div>
  );
}
