"use client";

import { useState } from "react";
import { MAX_FILE_MB, savePost, type Post } from "@/lib/memberPosts";
import type { BoardId } from "@/lib/members";
import { Field, Message, SubmitButton } from "./AuthForm";
import { fileSize } from "./PostFiles";

// 운영자가 글을 쓰거나 고치는 화면
export default function PostEditor({
  board,
  post,
  onCancel,
  onSaved,
}: {
  board: BoardId;
  post: Post | null;
  onCancel: () => void;
  onSaved: (id: number) => Promise<void>;
}) {
  const [keep, setKeep] = useState(post?.files ?? []);
  const [add, setAdd] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = [...(e.target.files ?? [])];
    e.target.value = ""; // 같은 파일을 다시 고를 수 있게
    const tooBig = picked.filter((f) => f.size > MAX_FILE_MB * 1024 * 1024);
    setMessage(tooBig.length ? `${tooBig.map((f) => f.name).join(", ")}: 파일 하나에 ${MAX_FILE_MB}MB까지만 올릴 수 있어요.` : "");
    setAdd((files) => [...files, ...picked.filter((f) => !tooBig.includes(f))]);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title")).trim();
    if (!title) return setMessage("제목을 적어 주세요.");
    setBusy(true);
    setMessage("");
    try {
      await onSaved(await savePost(board, post, { title, body: String(form.get("body")).trim(), keep, add }));
    } catch {
      setMessage("저장하지 못했어요. 적은 내용은 그대로 있으니 인터넷 연결을 확인하고 다시 눌러 주세요.");
      setBusy(false);
    }
  }

  const removeStyle = "shrink-0 cursor-pointer text-sm font-bold text-red-700 underline underline-offset-4 dark:text-red-400";
  return (
    <form method="post" onSubmit={submit} className="max-w-3xl space-y-6">
      <h2 className="text-2xl font-extrabold">{post ? "글 고치기" : "새 글 쓰기"}</h2>
      <Field label="제목" name="title" maxLength={100} defaultValue={post?.title} />
      <label className="block">
        <span className="text-sm font-semibold text-ink/80">내용</span>
        <textarea
          name="body"
          rows={14}
          maxLength={20000}
          defaultValue={post?.body}
          className="mt-2 block w-full border border-ink/30 bg-paper px-4 py-3 leading-relaxed outline-none focus:border-ink focus:ring-1 focus:ring-ink"
        />
        <span className="mt-1 block text-sm text-ink/60">https:// 로 시작하는 주소는 자동으로 링크가 돼요.</span>
      </label>
      <div>
        <label className="inline-block cursor-pointer border border-ink/30 px-5 py-3 font-bold focus-within:ring-2 focus-within:ring-ink hover:bg-ink hover:text-paper">
          파일·사진 추가
          <input type="file" multiple onChange={pick} disabled={busy} className="sr-only" />
        </label>
        <span className="ml-3 text-sm text-ink/60">파일 하나에 {MAX_FILE_MB}MB까지</span>
        {keep.length + add.length > 0 && (
          <ul className="mt-4 border-t border-ink/30">
            {keep.map((f) => (
              <li key={f.path} className="flex justify-between gap-4 border-b border-ink/15 py-3">
                <span className="min-w-0 break-all">{f.name}</span>
                <button type="button" disabled={busy} onClick={() => setKeep(keep.filter((k) => k !== f))} className={removeStyle}>빼기</button>
              </li>
            ))}
            {add.map((f, i) => (
              <li key={i} className="flex justify-between gap-4 border-b border-ink/15 py-3">
                <span className="min-w-0 break-all">{f.name} <span className="label text-ink/60">{fileSize(f.size)} · 새 파일</span></span>
                <button type="button" disabled={busy} onClick={() => setAdd(add.filter((a) => a !== f))} className={removeStyle}>빼기</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Message text={message} />
      <div className="grid grid-cols-2 gap-3">
        <button type="button" disabled={busy} onClick={onCancel} className="cursor-pointer border border-ink/30 py-4 font-bold hover:bg-ink hover:text-paper">취소</button>
        <SubmitButton busy={busy}>{post ? "고친 내용 저장" : "올리기"}</SubmitButton>
      </div>
    </form>
  );
}
