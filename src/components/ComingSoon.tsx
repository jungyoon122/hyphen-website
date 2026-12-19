// 아직 내용이 없는 곳에 보여 주는 "준비 중" 안내입니다.
export default function ComingSoon({ message }: { message: string }) {
  return (
    <div className="border-y border-gray-300 py-20 text-center">
      <p className="text-lg font-semibold text-gray-800">등록된 게시물이 없습니다.</p>
      <p className="mt-2 text-gray-500">{message}</p>
    </div>
  );
}
