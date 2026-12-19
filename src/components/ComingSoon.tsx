// 아직 내용이 없는 곳에 보여 주는 "준비 중" 안내입니다.
export default function ComingSoon({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center">
      <p className="text-4xl">🛠️</p>
      <p className="mt-4 text-lg font-bold text-gray-700">준비 중이에요</p>
      <p className="mt-2 text-gray-500">{message}</p>
    </div>
  );
}
