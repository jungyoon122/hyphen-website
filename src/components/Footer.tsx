import { site } from "@/lib/site";

// 모든 페이지 맨 아래에 보이는 영역입니다. (운영자 로그인 링크는 일부러 넣지 않아요)
export default function Footer() {
  return (
    <footer className="mt-auto bg-brand-dark text-gray-300">
      <div className="mx-auto max-w-6xl px-5 py-10 text-sm">
        <p className="text-lg font-bold text-white">
          {site.name} <span className="text-xs tracking-widest text-gray-400">{site.nameEn}</span>
        </p>
        <p className="mt-1">{site.affiliation}</p>
        <div className="mt-4 space-y-1">
          <p>이메일: {site.email}</p>
          <p>
            인스타그램:{" "}
            <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="underline hover:text-white">
              {site.instagramHandle}
            </a>
          </p>
        </div>
        <p className="mt-6 text-xs text-gray-500">© {site.nameEn}. All rights reserved.</p>
      </div>
    </footer>
  );
}
