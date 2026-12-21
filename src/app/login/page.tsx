import type { Metadata } from "next";

// 운영자 로그인 화면 (/login)
// 지금은 "모양만" 있어요. 실제 로그인(아이디·비밀번호 확인)은 2단계에서 Supabase를 연결해야 동작해요.
// 그래서 지금은 버튼을 눌러도 아무 일도 일어나지 않게 막아 두었어요.
export const metadata: Metadata = {
  title: "운영자 로그인",
  robots: { index: false, follow: false }, // 검색엔진(구글 등)에 이 화면이 나오지 않게
};

export default function LoginPage() {
  return (
    <section className="mx-auto grid max-w-7xl border-x border-ink/15 md:grid-cols-2">
      <div className="hidden border-r border-ink/15 bg-brand-dark p-12 text-white md:flex md:flex-col md:justify-between">
        <p className="label text-white/50">Admin</p>
        <div>
          <p className="text-4xl font-extrabold leading-tight tracking-tight">운영진 전용</p>
          <p className="mt-4 max-w-sm leading-relaxed text-white/70">
            로그인한 운영진만 활동(작품)과 게시판 글을 쓰고, 고치고, 지울 수 있어요.
          </p>
        </div>
      </div>

      <div className="px-6 py-16 md:px-16 md:py-24">
        <p className="label text-ink/50">Login</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">운영자 로그인</h1>

        <form className="mt-10 max-w-sm space-y-5">
          <label className="block">
            <span className="label text-ink/60">이메일</span>
            <input type="email" autoComplete="off" className="mt-2 block w-full border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink" />
          </label>
          <label className="block">
            <span className="label text-ink/60">비밀번호</span>
            <input type="password" autoComplete="off" className="mt-2 block w-full border border-ink/30 bg-paper px-4 py-3 outline-none focus:border-ink" />
          </label>
          <button type="button" disabled className="w-full cursor-not-allowed bg-brand py-4 font-bold text-white opacity-60">
            로그인
          </button>
        </form>

        <p className="mt-6 max-w-sm border-l-2 border-ink/30 pl-4 text-sm leading-relaxed text-ink/60">
          아직 준비 중인 화면이에요. 로그인 기능은 다음 단계에서 연결됩니다.
        </p>
      </div>
    </section>
  );
}
