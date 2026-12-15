export default function TechnicalAnnotation({
  code,
  label,
  className = '',
  accent = 'cobalt',
}) {
  const dotColor =
    accent === 'orange'
      ? 'bg-[#C96B37]'
      : accent === 'cyan'
      ? 'bg-[#42C4E5]'
      : 'bg-[#2457F5]';

  return (
    <div
      className={`inline-flex items-center gap-2 bg-white/95 border border-[#D4DEE8] rounded-[6px] px-3 py-1.5 shadow-[0_6px_18px_-8px_rgba(16,36,58,0.18)] ${className}`}
    >
      <span className={`w-2 h-2 rounded-full ${dotColor}`} aria-hidden="true" />
      {code && (
        <span className="font-mono-tech text-[10.5px] text-[#586779] tracking-[0.08em]">
          {code}
        </span>
      )}
      <span className="text-[12.5px] font-semibold text-[#10243A] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
