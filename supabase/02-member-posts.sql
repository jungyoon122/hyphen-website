-- ──────────────────────────────────────────────
-- 3-1단계: 부원 전용 글과 첨부 파일
-- 01-login.sql 을 먼저 실행한 뒤, 이 파일 전체를 SQL Editor 에 붙여 넣고 Run 을 누르세요.
-- 여러 번 실행해도 괜찮아요. (이미 올린 글과 파일은 지워지지 않아요)
--
-- 규칙: 부원은 읽기만, 운영자는 쓰기·고치기·지우기까지. 로그인하지 않으면 아무것도 못 봐요.
-- ──────────────────────────────────────────────

create table if not exists public.member_posts (
  id bigint generated always as identity primary key,
  -- welcome 신입생 안내 | study 스터디 자료 | meeting 정기모임 결과 | order 모의주문 주제
  board text not null check (board in ('welcome', 'study', 'meeting', 'order')),
  title text not null check (char_length(btrim(title)) between 1 and 100),
  body text not null default '' check (char_length(body) <= 20000),
  files jsonb not null default '[]' check (jsonb_typeof(files) = 'array'), -- [{ path, name, size }]
  author_id uuid default auth.uid() references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists member_posts_board_idx on public.member_posts (board, created_at desc);

alter table public.member_posts enable row level security;
revoke all on public.member_posts from public, anon, authenticated;
grant select, delete on public.member_posts to authenticated;
grant insert (board, title, body, files) on public.member_posts to authenticated;
grant update (title, body, files) on public.member_posts to authenticated;

drop policy if exists "부원은 읽기" on public.member_posts;
create policy "부원은 읽기" on public.member_posts
  for select to authenticated using ((select private.is_member()));
drop policy if exists "운영자는 쓰기" on public.member_posts;
create policy "운영자는 쓰기" on public.member_posts
  for insert to authenticated with check ((select private.is_admin()));
drop policy if exists "운영자는 고치기" on public.member_posts;
create policy "운영자는 고치기" on public.member_posts
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
drop policy if exists "운영자는 지우기" on public.member_posts;
create policy "운영자는 지우기" on public.member_posts
  for delete to authenticated using ((select private.is_admin()));

-- 고친 시각을 자동으로 남겨요
create or replace function private.touch_updated_at() returns trigger
language plpgsql set search_path = ''
as $$ begin new.updated_at := now(); return new; end $$;
revoke all on function private.touch_updated_at() from public, anon, authenticated;
drop trigger if exists member_posts_touch on public.member_posts;
create trigger member_posts_touch before update on public.member_posts
  for each row execute function private.touch_updated_at();

-- ───────── 첨부 파일 보관함 (비공개, 파일 하나에 50MB까지) ─────────
insert into storage.buckets (id, name, public, file_size_limit)
values ('member-files', 'member-files', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

drop policy if exists "부원 전용 파일 읽기" on storage.objects;
create policy "부원 전용 파일 읽기" on storage.objects
  for select to authenticated using (bucket_id = 'member-files' and (select private.is_member()));
drop policy if exists "부원 전용 파일 올리기" on storage.objects;
create policy "부원 전용 파일 올리기" on storage.objects
  for insert to authenticated with check (bucket_id = 'member-files' and (select private.is_admin()));
drop policy if exists "부원 전용 파일 지우기" on storage.objects;
create policy "부원 전용 파일 지우기" on storage.objects
  for delete to authenticated using (bucket_id = 'member-files' and (select private.is_admin()));
