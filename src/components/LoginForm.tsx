"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { afterLogin } from "@/lib/members";
import { getSupabase } from "@/lib/supabase";
import { errorText, Field, Message, SubmitButton } from "./AuthForm";

export default function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    setBusy(true);
    setMessage("");
    const { error } = await getSupabase().auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
    });
    setBusy(false);
    if (error) setMessage(errorText(error));
    else {
      element.reset(); // 적은 비밀번호가 화면에 남지 않게 지워요
      router.push(afterLogin());
    }
  }

  return (
    <>
      <form method="post" onSubmit={submit} className="space-y-5">
        <Field label="이메일" name="email" type="email" autoComplete="email" />
        <Field label="비밀번호" name="password" type="password" autoComplete="current-password" />
        <Message text={message} />
        <SubmitButton busy={busy}>로그인</SubmitButton>
      </form>
      <div className="mt-8 border-t border-ink/15 pt-6">
        <p>
          아직 가입하지 않았나요?{" "}
          <Link href="/signup" className="font-bold text-accent underline underline-offset-4">부원 가입</Link>
        </p>
        <p className="mt-3 text-sm text-ink/60">비밀번호를 잊었다면 운영진에게 알려 주세요. 임시 비밀번호를 드려요.</p>
      </div>
    </>
  );
}
