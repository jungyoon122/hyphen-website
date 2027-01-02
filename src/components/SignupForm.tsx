"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { afterLogin } from "@/lib/members";
import { getSupabase } from "@/lib/supabase";
import { errorText, Field, Message, SubmitButton } from "./AuthForm";

export default function SignupForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    const text = (key: string) => String(form.get(key)).trim();
    const password = String(form.get("password"));
    if (!text("name")) return setMessage("이름을 적어 주세요.");
    if (password !== form.get("password2")) return setMessage("비밀번호 두 개가 서로 달라요.");

    setBusy(true);
    setMessage("");
    // 부원 코드가 맞는지는 Supabase 안에서 확인해요 (supabase/01-login.sql)
    const { data, error } = await getSupabase().auth.signUp({
      email: text("email"),
      password,
      options: { data: { name: text("name"), member_code: text("code") } },
    });
    setBusy(false);
    if (error) setMessage(errorText(error));
    else if (!data.session) setMessage("가입을 마치지 못했어요. 이메일 확인이 필요한 상태이니 운영진에게 알려 주세요.");
    else {
      element.reset(); // 적은 비밀번호가 화면에 남지 않게 지워요
      router.push(afterLogin());
    }
  }

  return (
    <>
      <form method="post" onSubmit={submit} className="space-y-5">
        <Field label="부원 코드" name="code" autoComplete="off" autoCapitalize="none" hint="운영진에게 받은 코드를 적어 주세요." />
        <Field label="이름" name="name" autoComplete="name" maxLength={30} />
        <Field label="이메일" name="email" type="email" autoComplete="email" />
        <Field label="비밀번호" name="password" type="password" autoComplete="new-password" minLength={8} hint="8자 이상" />
        <Field label="비밀번호 한 번 더" name="password2" type="password" autoComplete="new-password" minLength={8} />
        <p className="border-l-2 border-ink/30 pl-4 text-sm leading-relaxed text-ink/60">
          이름과 이메일은 부원 확인과 로그인에만 쓰고, 운영진만 볼 수 있어요. 탈퇴하고 싶으면 운영진에게 알려 주세요.
        </p>
        <Message text={message} />
        <SubmitButton busy={busy}>가입하기</SubmitButton>
      </form>
      <p className="mt-8 border-t border-ink/15 pt-6">
        이미 가입했나요?{" "}
        <Link href="/login" className="font-bold text-accent underline underline-offset-4">로그인</Link>
      </p>
    </>
  );
}
