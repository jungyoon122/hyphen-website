// 사진이나 스크린샷이 들어갈 자리입니다. 실제 사진이 생기면 <Image>로 바꿔 주세요.
export default function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center text-sm text-gray-400 ${className}`}
    >
      📷 {label}
    </div>
  );
}
