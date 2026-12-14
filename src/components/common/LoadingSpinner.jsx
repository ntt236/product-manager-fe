export default function LoadingSpinner({ text = 'Đang tải dữ liệu...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="w-6 h-6 border-2 border-hairline border-t-ink rounded-full animate-spin" />
      <span className="text-[11px] text-muted font-mono uppercase tracking-[0.16em]">{text}</span>
    </div>
  );
}
