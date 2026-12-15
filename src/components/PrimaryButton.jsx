import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function PrimaryButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  icon = 'upRight',
  ...props
}) {
  const baseStyles =
    'leo-btn group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-[6px] font-semibold text-[15px] sm:text-[15.5px] transition-all duration-200 cursor-pointer select-none';

  const variants = {
    primary:
      'bg-[#2457F5] text-white hover:bg-[#1C47D6] shadow-[0_6px_18px_-6px_rgba(36,87,245,0.45)] border border-[#2457F5]',
    secondary:
      'bg-transparent text-[#10243A] border border-[#10243A] hover:bg-[#10243A] hover:text-white',
    dark:
      'bg-white text-[#091827] border border-white hover:bg-[#E8F0FC] hover:text-[#2457F5]',
    darkOutline:
      'bg-transparent text-white border border-[#CAD8E6]/45 hover:border-[#42C4E5] hover:text-[#42C4E5]',
  };

  const IconComp = icon === 'right' ? ArrowRight : icon === 'none' ? null : ArrowUpRight;
  const arrowClass = icon === 'right' ? 'leo-btn-arrow-right' : 'leo-btn-arrow';

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        <span>{children}</span>
        {IconComp && (
          <IconComp className={`w-[18px] h-[18px] stroke-[1.75] shrink-0 ${arrowClass}`} aria-hidden="true" />
        )}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      <span>{children}</span>
      {IconComp && (
        <IconComp className={`w-[18px] h-[18px] stroke-[1.75] shrink-0 ${arrowClass}`} aria-hidden="true" />
      )}
    </button>
  );
}
