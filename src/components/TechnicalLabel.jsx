export default function TechnicalLabel({ text, dark = false, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono-tech text-[12px] tracking-[0.14em] uppercase ${
        dark ? 'text-[#42C4E5]' : 'text-[#2457F5]'
      } ${className}`}
    >
      <span
        className={`inline-block w-5 h-[1.5px] ${
          dark ? 'bg-[#42C4E5]' : 'bg-[#2457F5]'
        }`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
