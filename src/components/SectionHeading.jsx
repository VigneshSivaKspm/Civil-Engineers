import TechnicalLabel from './TechnicalLabel';

export default function SectionHeading({
  label,
  title,
  description,
  dark = false,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {label && (
        <TechnicalLabel
          text={label}
          dark={dark}
          className={isCentered ? 'justify-center' : ''}
        />
      )}
      <h2
        className={`font-heading font-semibold type-section mt-3.5 whitespace-pre-line ${
          dark ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[16px] sm:text-[17.5px] leading-[1.68] max-w-[65ch] ${
            isCentered ? 'mx-auto' : ''
          } ${dark ? 'text-[#CAD8E6]' : 'text-[#586779]'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
