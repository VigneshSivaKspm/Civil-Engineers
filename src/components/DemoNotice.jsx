import { Info } from 'lucide-react';

export default function DemoNotice({
  text,
  dark = false,
  compact = false,
  className = '',
}) {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-[6px] border ${
        compact ? 'px-3.5 py-2.5 text-[12.5px]' : 'px-4 py-3 text-[13.5px]'
      } leading-[1.55] ${
        dark
          ? 'bg-[#10243A]/75 border-[#42C4E5]/25 text-[#CAD8E6]'
          : 'bg-[#E8F0FC]/60 border-[#CAD8E6] text-[#586779]'
      } ${className}`}
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 stroke-[1.75] ${
          dark ? 'text-[#42C4E5]' : 'text-[#2457F5]'
        }`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
