import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  theme = 'light',
  showSupportingLabel = true,
  size = 'header',
  href = '#home',
  onClick,
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.logo.localPath);

  const handleImgError = () => {
    if (imgSrc !== BRAND_CONFIG.logo.officialUrl) {
      setImgSrc(BRAND_CONFIG.logo.officialUrl);
    }
  };

  const isDark = theme === 'dark';

  const logoHeightClass =
    size === 'footer'
      ? 'h-9 sm:h-10 lg:h-12 w-auto'
      : 'h-[34px] sm:h-[40px] lg:h-[46px] w-auto';

  const Wrapper = href ? 'a' : 'div';

  return (
    <Wrapper
      href={href || undefined}
      onClick={onClick}
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#2457F5] focus-visible:outline-offset-4 rounded-[6px]"
      aria-label={`${BRAND_CONFIG.businessName} — ${BRAND_CONFIG.supportingLabel}`}
    >
      <span
        className={`inline-flex items-center justify-center shrink-0 rounded-[6px] p-1 ${
          isDark
            ? 'bg-[#091827]/90 border border-[#CAD8E6]/15'
            : 'bg-white border border-[#D4DEE8]/70'
        }`}
      >
        <img
          src={imgSrc}
          alt={BRAND_CONFIG.logo.alt}
          onError={handleImgError}
          className={`${logoHeightClass} object-contain select-none`}
          decoding="async"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-[-0.02em] text-[17px] sm:text-[19px] lg:text-[20px] whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[#10243A]'
          }`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showSupportingLabel && (
          <span
            className={`font-mono-tech text-[10px] sm:text-[10.5px] tracking-[0.14em] uppercase mt-1 whitespace-nowrap ${
              isDark ? 'text-[#42C4E5]' : 'text-[#586779]'
            }`}
          >
            {BRAND_CONFIG.supportingLabel}
          </span>
        )}
      </span>
    </Wrapper>
  );
}
