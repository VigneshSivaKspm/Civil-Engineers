import { useEffect, useRef } from 'react';
import { X, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import BrandLogo from './BrandLogo';

export default function MobileMenu({ isOpen, onClose, activeSection }) {
  const closeBtnRef = useRef(null);
  const drawerRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const prevFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 bg-white bg-blueprint-grid flex flex-col justify-between overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4DEE8] bg-white/95 sticky top-0 z-10">
        <BrandLogo size="header" href="#home" onClick={onClose} />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-11 h-11 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] flex items-center justify-center hover:border-[#2457F5] hover:text-[#2457F5] cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Mobile Primary" className="px-5 py-7 flex-1">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#586779] mb-4">
          {BRAND_CONFIG.referenceStrip}
        </p>
        <ul className="divide-y divide-[#D4DEE8] border-y border-[#D4DEE8] bg-white/85">
          {BRAND_CONFIG.navigationLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={onClose}
                  className={`flex items-center justify-between py-4 px-2 text-[19px] font-heading font-semibold transition-colors ${
                    isActive
                      ? 'text-[#2457F5]'
                      : 'text-[#10243A] hover:text-[#2457F5]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono-tech text-[12px] text-[#586779]">
                      {link.refCode}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.75] text-[#586779]" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-7">
          <a
            href="#consultation"
            onClick={onClose}
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-[6px] bg-[#2457F5] text-white font-semibold text-[16px] px-5 py-3 hover:bg-[#1C47D6]"
          >
            <span>Consult an Engineer</span>
            <ArrowUpRight className="w-[18px] h-[18px] stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>
      </nav>

      {/* Contact Placeholders */}
      <div className="px-5 py-5 bg-[#F8FAFC] border-t border-[#D4DEE8] space-y-2.5 text-[14px] text-[#586779]">
        <div className="flex items-center gap-2.5">
          <Phone className="w-4 h-4 text-[#2457F5] shrink-0" aria-hidden="true" />
          <span>{BRAND_CONFIG.contact.phoneDisplay} (Demo Placeholder)</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Mail className="w-4 h-4 text-[#2457F5] shrink-0" aria-hidden="true" />
          <span>{BRAND_CONFIG.contact.emailDisplay}</span>
        </div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#586779] pt-1">
          {BRAND_CONFIG.demonstration.documentLabel}
        </p>
      </div>
    </div>
  );
}
