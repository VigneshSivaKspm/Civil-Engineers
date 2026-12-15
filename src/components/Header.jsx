import { useEffect, useState } from 'react';
import { Phone, ArrowUpRight, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useActiveSection } from '../hooks/useActiveSection';
import BrandLogo from './BrandLogo';
import MobileMenu from './MobileMenu';

const SECTION_IDS = BRAND_CONFIG.navigationLinks.map((n) => n.id);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b border-[#D4DEE8] ${
          scrolled
            ? 'bg-white/95 backdrop-blur-sm shadow-[0_6px_24px_-16px_rgba(16,36,58,0.22)]'
            : 'bg-white'
        }`}
      >
        <div className="leo-container">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-200 ${
              scrolled ? 'py-2.5' : 'py-3.5'
            }`}
          >
            {/* Left: Official Logo + LEO Civil Engineers */}
            <BrandLogo size="header" href="#home" />

            {/* Center: Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
              {BRAND_CONFIG.navigationLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    data-active={isActive ? 'true' : 'false'}
                    className={`tech-line-hover py-1.5 text-[14.5px] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#2457F5] font-semibold'
                        : 'text-[#202C39] hover:text-[#2457F5]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Contact Placeholder + Primary CTA + Mobile Hamburger */}
            <div className="flex items-center gap-3.5">
              <div className="hidden xl:flex items-center gap-2 text-[13.5px] text-[#586779] pr-2 border-r border-[#D4DEE8]">
                <Phone className="w-4 h-4 text-[#2457F5] stroke-[1.75]" aria-hidden="true" />
                <span className="font-mono-tech text-[12.5px] text-[#10243A]">
                  {BRAND_CONFIG.contact.phoneDisplay}
                </span>
              </div>

              <a
                href="#consultation"
                className="hidden sm:inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-[6px] bg-[#2457F5] text-white text-[14px] font-semibold hover:bg-[#1C47D6] transition-colors whitespace-nowrap group"
              >
                <span>Consult an Engineer</span>
                <ArrowUpRight
                  className="w-4 h-4 stroke-[1.75] leo-btn-arrow"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden w-11 h-11 rounded-[6px] border border-[#D4DEE8] bg-[#F8FAFC] text-[#10243A] flex items-center justify-center hover:border-[#2457F5] hover:text-[#2457F5] cursor-pointer"
              >
                <Menu className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Narrow Technical Reference Strip */}
        <div className="border-t border-[#E9EEF3] bg-[#F8FAFC]">
          <div className="leo-container py-1.5 flex items-center justify-between gap-4">
            <p className="font-mono-tech text-[10.5px] sm:text-[11px] tracking-[0.14em] text-[#586779] truncate">
              {BRAND_CONFIG.referenceStrip}
            </p>
            <span className="hidden md:inline-block font-mono-tech text-[10.5px] tracking-[0.12em] text-[#28785D]">
              {BRAND_CONFIG.demonstration.documentLabel}
            </span>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
