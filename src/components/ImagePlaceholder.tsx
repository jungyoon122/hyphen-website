// 사진이나 스크린샷이 들어갈 자리입니다. 실제 사진이 생기면 <Image>로 바꿔 주세요.
export default function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`layer-lines flex aspect-video items-end border border-ink/25 p-3 ${className}`}>
      <span className="bg-paper px-2 py-1 text-xs text-ink/60">{label}</span>
    </div>
  );
}
