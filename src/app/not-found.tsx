import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-5xl font-extrabold text-brand">404</p>
      <p className="mt-4 text-gray-600">찾으시는 페이지가 없어요.</p>
      <Link href="/" className="mt-6 inline-block text-brand hover:underline">
        메인으로 돌아가기
      </Link>
    </div>
  );
}
