"use client";

import Link from "next/link";
import { useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { errorText, Field, Message, SubmitButton } from "./AuthForm";
import { useAuth } from "./AuthProvider";

export default function AccountPanel() {
  const { status, email, profile } = useAuth();

  if (status === "loading") return <p className="text-ink/60">확인하는 중이에요…</p>;
  if (status === "out")
    return (
      <p>
        로그인이 필요해요.{" "}
        <Link href="/login" className="font-bold text-accent underline underline-offset-4">로그인하기</Link>
      </p>
    );

  return (
    <>
      {profile ? (
        <dl className="border-t border-ink">
          {[
            ["이름", profile.name],
            ["이메일", email],
            ["권한", profile.role === "admin" ? "운영자" : "부원"],
          ].map(([k, v]) => (
            <div key={k} className="flex border-b border-ink/15 py-3">
              <dt className="w-20 shrink-0 font-semibold text-ink/60">{k}</dt>
              <dd className="min-w-0 break-all font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <Message text="회원 정보를 불러오지 못했어요. 새로고침해도 같으면 운영진에게 알려 주세요." />
      )}
      <PasswordForm email={email} />
      <button
        type="button"
        onClick={() => getSupabase().auth.signOut({ scope: "local" })}
        className="mt-10 w-full cursor-pointer border border-ink/30 py-4 font-bold hover:bg-ink hover:text-paper"
      >
        로그아웃
      </button>
    </>
  );
}

function PasswordForm({ email }: { email: string }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ text: "", ok: false });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    const password = String(form.get("password"));
    if (password !== form.get("password2")) return setMessage({ text: "새 비밀번호 두 개가 서로 달라요.", ok: false });

    setBusy(true);
    setMessage({ text: "", ok: false });
    // 자리를 비운 사이 다른 사람이 바꾸지 못하게, 지금 비밀번호부터 확인해요
    const { auth } = getSupabase();
    const check = await auth.signInWithPassword({ email, password: String(form.get("current")) });
    const error = check.error ?? (await auth.updateUser({ password })).error;
    setBusy(false);
    if (error) return setMessage({ text: check.error?.code === "invalid_credentials" ? "지금 비밀번호가 맞지 않아요." : errorText(error), ok: false });
    element.reset();
    setMessage({ text: "비밀번호를 바꿨어요.", ok: true });
  }

  return (
    <form method="post" onSubmit={submit} className="mt-10 space-y-5">
      <h2 className="text-xl font-extrabold">비밀번호 바꾸기</h2>
      <Field label="지금 비밀번호" name="current" type="password" autoComplete="current-password" />
      <Field label="새 비밀번호" name="password" type="password" autoComplete="new-password" minLength={8} hint="8자 이상" />
      <Field label="새 비밀번호 한 번 더" name="password2" type="password" autoComplete="new-password" minLength={8} />
      <Message text={message.text} ok={message.ok} />
      <SubmitButton busy={busy}>비밀번호 바꾸기</SubmitButton>
    </form>
  );
}
