import type { BoardId } from "./members";
import { getSupabase } from "./supabase";

// 부원 전용 글과 첨부 파일을 Supabase에서 읽고 쓰는 곳
export type PostFile = { path: string; name: string; size: number };
export type Post = { id: number; title: string; body: string; files: PostFile[]; created_at: string; updated_at: string };

export const MAX_FILE_MB = 50; // 무료 요금제에서 파일 하나의 최대 크기
const storage = () => getSupabase().storage.from("member-files");

export async function loadPosts(board: BoardId) {
  const { data, error } = await getSupabase()
    .from("member_posts")
    .select("id, title, body, files, created_at, updated_at")
    .eq("board", board)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Post[];
}

// post 가 있으면 고치기, 없으면 새 글. 저장한 글 번호를 돌려줘요.
export async function savePost(
  board: BoardId,
  post: Post | null,
  values: { title: string; body: string; keep: PostFile[]; add: File[] },
) {
  const uploaded: PostFile[] = [];
  try {
    for (const file of values.add) {
      // 보관함은 한글 파일 이름을 받지 않아서, 저장할 때만 임의의 영어 이름을 써요
      const ext = /\.[a-z0-9]{1,8}$/i.exec(file.name)?.[0].toLowerCase() ?? "";
      const path = `${board}/${crypto.randomUUID()}${ext}`;
      const { error } = await storage().upload(path, file);
      if (error) throw error;
      uploaded.push({ path, name: file.name, size: file.size });
    }
    const row = { title: values.title, body: values.body, files: [...values.keep, ...uploaded] };
    const table = getSupabase().from("member_posts");
    const { data, error } = await (post ? table.update(row).eq("id", post.id) : table.insert({ board, ...row })).select("id").single();
    if (error) throw error;

    const removed = post?.files.filter((f) => !values.keep.includes(f)) ?? [];
    await removeFiles(removed);
    return data.id as number;
  } catch (error) {
    await removeFiles(uploaded); // 글 저장에 실패하면 방금 올린 파일도 치워요
    throw error;
  }
}

export async function deletePost(post: Post) {
  const { error } = await getSupabase().from("member_posts").delete().eq("id", post.id).select("id").single();
  if (error) throw error;
  await removeFiles(post.files);
}

async function removeFiles(files: PostFile[]) {
  if (files.length) await storage().remove(files.map((f) => f.path));
}

// 1시간 동안만 열리는 파일 주소를 받아요
export async function fileUrls(files: PostFile[]) {
  const { data, error } = await storage().createSignedUrls(files.map((f) => f.path), 3600);
  if (error) throw error;
  return Object.fromEntries(data.filter((d) => d.path && d.signedUrl).map((d) => [d.path, d.signedUrl])) as Record<string, string>;
}
