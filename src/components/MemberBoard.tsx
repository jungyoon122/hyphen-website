"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { deletePost, loadPosts, type Post } from "@/lib/memberPosts";
import type { BoardId } from "@/lib/members";
import { useAuth } from "./AuthProvider";
import ComingSoon from "./ComingSoon";
import PostEditor from "./PostEditor";
import PostFiles from "./PostFiles";

const day = (iso: string) => new Date(iso).toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }).replaceAll("-", ".");

// 부원 전용 게시판 하나. 주소로 화면을 구분해요.
//   (없음) 목록 | ?post=3 글 보기 | ?post=3&edit=1 고치기 | ?write=1 새 글
export default function MemberBoard({ board }: { board: BoardId }) {
  const router = useRouter();
  const params = useSearchParams();
  const isAdmin = useAuth().profile?.role === "admin";
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [failed, setFailed] = useState(false);
  const base = `/members/${board}`;

  const reload = useCallback(
    () =>
      loadPosts(board).then(
        (list) => {
          setPosts(list);
          setFailed(false);
        },
        () => setFailed(true),
      ),
    [board],
  );
  useEffect(() => {
    void reload();
  }, [reload]);

  if (failed)
    return (
      <p className="py-10 font-semibold">
        글을 불러오지 못했어요.{" "}
        <button type="button" onClick={reload} className="cursor-pointer text-accent underline underline-offset-4">다시 시도</button>
      </p>
    );
  if (!posts) return <p className="py-10 text-ink/60">불러오는 중이에요…</p>;

  const id = params.get("post");
  const post = posts.find((p) => String(p.id) === id) ?? null;

  if (isAdmin && (params.has("write") || (post && params.has("edit"))))
    return (
      <PostEditor
        key={post?.id ?? "new"}
        board={board}
        post={post}
        onCancel={() => router.replace(post ? `${base}?post=${post.id}` : base)}
        onSaved={async (savedId) => {
          await reload();
          router.replace(`${base}?post=${savedId}`);
        }}
      />
    );

  if (id) {
    if (!post)
      return (
        <p className="py-10 font-semibold">
          지워졌거나 없는 글이에요. <Link href={base} className="text-accent underline underline-offset-4">목록으로</Link>
        </p>
      );
    return (
      <PostView
        key={post.id}
        post={post}
        base={base}
        isAdmin={isAdmin}
        onDeleted={async () => {
          await reload();
          router.replace(base);
        }}
      />
    );
  }

  return (
    <>
      {isAdmin && (
        <div className="mb-6 flex justify-end">
          <Link href={`${base}?write=1`} className="bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark">글 쓰기</Link>
        </div>
      )}
      {posts.length === 0 ? (
        <ComingSoon message="준비 중이에요. 운영진이 글을 올리면 여기에 보여요." />
      ) : (
        <ul className="border-t border-ink">
          {posts.map((p) => (
            <li key={p.id} className="border-b border-ink/15">
              <Link href={`${base}?post=${p.id}`} className="flex flex-col gap-1 px-2 py-5 hover:bg-paper-dark sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="min-w-0 break-words text-lg font-bold">{p.title}</span>
                <span className="label shrink-0 text-ink/60">
                  {p.files.length > 0 && `파일 ${p.files.length} · `}
                  {day(p.created_at)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function PostView({ post, base, isAdmin, onDeleted }: { post: Post; base: string; isAdmin: boolean; onDeleted: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function remove() {
    if (!window.confirm(`"${post.title}" 글을 지울까요?\n첨부 파일도 함께 지워지고, 되돌릴 수 없어요.`)) return;
    setBusy(true);
    try {
      await deletePost(post);
      await onDeleted();
    } catch {
      setMessage("지우지 못했어요. 잠시 후 다시 시도해 주세요.");
      setBusy(false);
    }
  }

  return (
    <article>
      <h2 className="break-words text-2xl font-extrabold tracking-tight md:text-3xl">{post.title}</h2>
      <p className="label mt-3 border-b border-ink pb-5 text-ink/60">
        {day(post.created_at)}
        {day(post.updated_at) !== day(post.created_at) && ` · ${day(post.updated_at)} 수정`}
      </p>
      {post.body && <div className="max-w-3xl whitespace-pre-wrap break-words py-8 text-[17px] leading-relaxed"><BodyText text={post.body} /></div>}
      {post.files.length > 0 && <PostFiles files={post.files} />}
      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-6 font-bold">
        <Link href={base} className="border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper">목록</Link>
        {isAdmin && (
          <>
            <Link href={`${base}?post=${post.id}&edit=1`} className="border border-ink/30 px-6 py-3 hover:bg-ink hover:text-paper">고치기</Link>
            <button type="button" onClick={remove} disabled={busy} className="cursor-pointer border border-red-700 px-6 py-3 text-red-700 hover:bg-red-700 hover:text-white disabled:opacity-50 dark:border-red-400 dark:text-red-400">
              {busy ? "지우는 중…" : "지우기"}
            </button>
          </>
        )}
        {message && <p role="status" className="text-sm text-red-700 dark:text-red-400">{message}</p>}
      </div>
    </article>
  );
}

// 글 안의 https:// 주소를 누를 수 있는 링크로 바꿔요
function BodyText({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s<>"')\]]+)/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noreferrer" className="break-all text-accent underline underline-offset-4">{part}</a>
    ) : (
      part
    ),
  );
}
