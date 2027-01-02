"use client";

import { useEffect, useState } from "react";
import { fileUrls, type PostFile } from "@/lib/memberPosts";

export const fileSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))}KB` : `${(bytes / 1024 / 1024).toFixed(1)}MB`);

// 글에 붙은 파일. 사진은 바로 보이고, 모든 파일은 내려받을 수 있어요.
export default function PostFiles({ files }: { files: PostFile[] }) {
  const [urls, setUrls] = useState<Record<string, string> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fileUrls(files).then(
      (result) => !cancelled && setUrls(result),
      () => !cancelled && setFailed(true),
    );
    return () => {
      cancelled = true;
    };
  }, [files]);

  const images = files.filter((f) => /\.(jpe?g|png|gif|webp)$/i.test(f.path) && urls?.[f.path]);
  return (
    <section className="py-6">
      {images.map((f) => (
        // eslint-disable-next-line @next/next/no-img-element -- 1시간짜리 비공개 주소라 next/image 를 쓰지 않아요
        <img key={f.path} src={urls![f.path]} alt={f.name} className="mb-6 max-h-[80svh] max-w-full border border-ink/15" />
      ))}
      <h3 className="font-extrabold">첨부 파일</h3>
      <ul className="mt-3 border-t border-ink">
        {files.map((f) => {
          const url = urls?.[f.path];
          return (
            <li key={f.path} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3">
              <span className="min-w-0 break-all">
                {f.name} <span className="label text-ink/60">{fileSize(f.size)}</span>
              </span>
              {url ? (
                <a href={`${url}&download=${encodeURIComponent(f.name)}`} className="shrink-0 font-bold text-accent underline underline-offset-4">내려받기</a>
              ) : (
                <span className="shrink-0 text-sm text-ink/60">{urls || failed ? "불러오지 못함" : "준비하는 중…"}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
