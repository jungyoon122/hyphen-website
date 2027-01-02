// 로그인·가입·내 정보 화면에서 같이 쓰는 틀과 입력칸
export function AuthShell({ en, title, children }: { en: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl border-x border-ink/15 md:grid-cols-2">
      <div className="hidden border-r border-ink/15 bg-brand-dark p-12 text-white md:flex md:flex-col md:justify-between">
        <p className="label text-white/50">Members</p>
        <div>
          <p className="text-4xl font-extrabold leading-tight tracking-tight">하이픈 부원 전용</p>
          <p className="mt-4 max-w-sm leading-relaxed text-white/70">
            운영진에게 받은 부원 코드로 가입할 수 있어요. 가입한 뒤에는 이메일과 비밀번호로 로그인합니다.
          </p>
        </div>
      </div>
      <div className="px-6 py-12 md:px-16 md:py-16">
        <p className="label text-ink/50">{en}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">{title}</h1>
        <div className="mt-8 max-w-sm">{children}</div>
      </div>
    </section>
  );
}

export function Field({ label, hint, ...input }: { label: string; hint?: string } & React.ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-ink/80">{label}</span>
      <input
        required
        {...input}
        className="mt-2 block w-full border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink focus:ring-1 focus:ring-ink"
      />
      {hint && <span className="mt-1 block text-sm text-ink/60">{hint}</span>}
    </label>
  );
}

export function SubmitButton({ busy, children }: { busy: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="w-full cursor-pointer bg-brand py-4 font-bold text-white hover:bg-brand-dark disabled:cursor-progress disabled:opacity-60">
      {busy ? "잠시만요…" : children}
    </button>
  );
}

export function Message({ text, ok = false }: { text: string; ok?: boolean }) {
  return (
    <p role="status" className={`min-h-6 text-sm font-semibold ${ok ? "text-accent" : "text-red-700 dark:text-red-400"}`}>
      {text}
    </p>
  );
}

// Supabase가 보내는 영어 오류를 쉬운 말로 바꿔요
export function errorText(error: { code?: string; message: string; status?: number }) {
  switch (error.code) {
    case "invalid_credentials":
      return "이메일 또는 비밀번호가 맞지 않아요.";
    case "user_already_exists":
    case "email_exists":
      return "이미 가입한 이메일이에요. 로그인해 주세요.";
    case "email_address_invalid":
    case "validation_failed":
      return "이메일 주소를 다시 확인해 주세요.";
    case "weak_password":
      return "비밀번호가 너무 쉬워요. 더 길거나 복잡하게 정해 주세요.";
    case "same_password":
      return "지금 비밀번호와 다른 비밀번호를 정해 주세요.";
    case "email_not_confirmed":
      return "이메일 확인이 끝나지 않은 계정이에요. 운영진에게 알려 주세요.";
  }
  if (error.message.includes("Database error saving new user")) return "부원 코드가 맞지 않아요. 운영진에게 받은 코드를 확인해 주세요.";
  if (error.status === 429) return "너무 여러 번 시도했어요. 잠시 후 다시 해 주세요.";
  return "처리하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.";
}
