// 아직 내용이 없는 곳에 보여 주는 "준비 중" 안내입니다.
// 배경의 가로줄 무늬는 3D 프린터가 한 층씩 쌓는 모양이에요.
export default function ComingSoon({ message }: { message: string }) {
  return (
    <div className="layer-lines border border-ink px-6 py-20 text-center">
      <p className="label inline-block bg-paper px-3 py-1 text-ink/60">Printing…</p>
      <p className="mt-6 text-xl font-extrabold">등록된 게시물이 없습니다.</p>
      <p className="mt-2 text-ink/70">{message}</p>
    </div>
  );
}
