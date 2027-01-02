-- ──────────────────────────────────────────────
-- 2단계: 부원 코드 가입과 로그인
-- Supabase → SQL Editor 에 전체를 붙여 넣고 Run 을 누르면 돼요.
-- 여러 번 실행해도 괜찮아요. (회원과 부원 코드는 지워지지 않아요)
--
-- ※ 이 파일은 GitHub에 공개돼요. 진짜 부원 코드나 비밀번호를 여기에 적지 마세요.
-- ──────────────────────────────────────────────

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

-- private = 웹사이트에서 직접 볼 수 없는 공간. 부원 코드는 암호화해서 여기에 둬요.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists private.member_code (
  id boolean primary key default true check (id), -- 항상 한 줄만 있게
  code_hash text not null,
  updated_at timestamptz not null default now()
);
alter table private.member_code enable row level security; -- 한 번 더 잠그기
revoke all on private.member_code from public, anon, authenticated;

-- 회원 목록. role: member = 부원, admin = 운영자
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 30),
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

-- ───────── 권한 확인 ─────────
create or replace function private.is_member() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = auth.uid()) $$;

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

revoke all on function private.is_member(), private.is_admin() from public, anon;
grant execute on function private.is_member(), private.is_admin() to authenticated;

-- 회원 목록은 본인 것만 볼 수 있고, 운영자는 모두 볼 수 있어요.
-- 웹사이트에서는 아무도 고칠 수 없어요. (스스로 운영자가 되는 것을 막기 위해서)
alter table public.profiles enable row level security;
revoke all on public.profiles from public, anon, authenticated;
grant select on public.profiles to authenticated;
drop policy if exists "본인 또는 운영자만 보기" on public.profiles;
create policy "본인 또는 운영자만 보기" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));

-- ───────── 가입할 때 부원 코드 확인 ─────────
create or replace function private.check_member_code() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  given text := btrim(coalesce(new.raw_user_meta_data ->> 'member_code', ''));
begin
  if not exists (
    select 1 from private.member_code c
    where c.code_hash = extensions.crypt(given, c.code_hash)
  ) then
    raise exception 'invalid member code';
  end if;
  -- 확인이 끝난 코드는 회원 정보에 남기지 않아요
  new.raw_user_meta_data := new.raw_user_meta_data - 'member_code';
  return new;
end $$;

create or replace function private.create_profile() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, name)
  values (new.id, btrim(coalesce(new.raw_user_meta_data ->> 'name', '')));
  return new;
end $$;

revoke all on function private.check_member_code(), private.create_profile() from public, anon, authenticated;

drop trigger if exists hyphen_check_member_code on auth.users;
create trigger hyphen_check_member_code before insert on auth.users
  for each row execute function private.check_member_code();

drop trigger if exists hyphen_create_profile on auth.users;
create trigger hyphen_create_profile after insert on auth.users
  for each row execute function private.create_profile();

-- ───────── 운영자가 SQL Editor 에서 쓰는 도구 ─────────
-- 부원 코드 정하기·바꾸기:   select private.set_member_code('새 코드');
create or replace function private.set_member_code(new_code text) returns text
language plpgsql security definer set search_path = ''
as $$
begin
  if char_length(btrim(coalesce(new_code, ''))) < 8 then
    raise exception '부원 코드는 8자 이상으로 정해 주세요.';
  end if;
  insert into private.member_code (id, code_hash)
  values (true, extensions.crypt(btrim(new_code), extensions.gen_salt('bf')))
  on conflict (id) do update set code_hash = excluded.code_hash, updated_at = now();
  return '부원 코드를 저장했어요.';
end $$;

-- 운영자로 지정:   select private.set_role('가입한 이메일', 'admin');
-- 부원으로 되돌리기: select private.set_role('가입한 이메일', 'member');
create or replace function private.set_role(user_email text, new_role text) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  found_name text;
begin
  update public.profiles p set role = new_role
  from auth.users u
  where u.id = p.id and lower(u.email) = lower(btrim(user_email))
  returning p.name into found_name;
  if found_name is null then
    raise exception '이 이메일로 가입한 사람이 없어요: %', user_email;
  end if;
  return found_name || ' → ' || new_role;
end $$;

-- 비밀번호를 잊은 부원에게 임시 비밀번호 주기:
--   select private.reset_password('가입한 이메일', '임시 비밀번호');
create or replace function private.reset_password(user_email text, temp_password text) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  target uuid;
begin
  if char_length(coalesce(temp_password, '')) < 8 then
    raise exception '임시 비밀번호는 8자 이상으로 정해 주세요.';
  end if;
  update auth.users
  set encrypted_password = extensions.crypt(temp_password, extensions.gen_salt('bf')), updated_at = now()
  where lower(email) = lower(btrim(user_email))
  returning id into target;
  if target is null then
    raise exception '이 이메일로 가입한 사람이 없어요: %', user_email;
  end if;
  delete from auth.sessions where user_id = target; -- 다른 기기에 남은 로그인도 끊어요
  return '임시 비밀번호로 바꿨어요. 로그인한 뒤 내 정보에서 바꾸라고 알려 주세요.';
end $$;

revoke all on function private.set_member_code(text), private.set_role(text, text), private.reset_password(text, text)
  from public, anon, authenticated;
