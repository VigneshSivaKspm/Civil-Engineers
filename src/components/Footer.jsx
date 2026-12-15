import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';
import { SOCIAL_PLACEHOLDERS } from './SocialIcons';

const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Engineering Expertise', href: '#expertise' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Technical Resources', href: '#technical-gallery' },
  { label: 'Consultation', href: '#consultation' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_DISCIPLINES = [
  'Structural Engineering',
  'Civil Engineering Consultancy',
  'Foundation Engineering',
  'Geotechnical Coordination',
  'Infrastructure Engineering',
  'Structural Assessment',
  'BIM & CAD Documentation',
];

function LegalDemoDialog({ type, onClose }) {
  const closeRef = useRef(null);
  useBodyScrollLock(Boolean(type));

  useEffect(() => {
    if (!type) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (prev && typeof prev.focus === 'function') prev.focus();
    };
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091827]/75 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-demo-title"
        className="w-full max-w-lg bg-white text-[#202C39] rounded-[8px] border border-[#D4DEE8] shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between">
          <div>
            <span className="font-mono-tech text-[10.5px] text-[#42C4E5] uppercase tracking-[0.12em]">
              {BRAND_CONFIG.demonstration.documentLabel}
            </span>
            <h3 id="legal-demo-title" className="font-heading font-semibold text-[19px]">
              {isPrivacy ? 'Privacy Policy — Demo' : 'Terms & Conditions — Demo'}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close legal notice dialog"
            className="w-9 h-9 rounded-[6px] border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-3 text-[14.5px] leading-[1.65] text-[#586779]">
          {isPrivacy ? (
            <>
              <p>
                This website for <strong className="text-[#10243A]">{BRAND_CONFIG.businessName}</strong> is a
                frontend-only demonstration interface. It does not collect, store, transmit,
                or process personal data.
              </p>
              <p>
                All personal input fields shown in the consultation brief are disabled
                demonstration placeholders, and no browser storage or backend endpoints
                are connected.
              </p>
            </>
          ) : (
            <>
              <p>
                All content, engineering case studies, conceptual diagrams, statistics,
                and deliverables presented on this demonstration site are purely illustrative.
              </p>
              <p>
                Nothing displayed constitutes professional civil or structural engineering
                advice, statutory compliance verification, or construction-ready drawings.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-[#D4DEE8] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[6px] bg-[#10243A] text-white text-[13.5px] font-semibold hover:bg-[#2457F5] cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [legalDialog, setLegalDialog] = useState(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blueprint-navy text-white dark-surface border-t border-[#42C4E5]/20">
      {/* Top Oversized Philosophy Title Block */}
      <div className="leo-container pt-14 pb-12 border-b border-white/12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5]">
              {BRAND_CONFIG.demonstration.documentLabel}
            </span>
            <p className="font-heading font-semibold text-[30px] sm:text-[42px] lg:text-[50px] leading-[1.1] mt-3 text-white">
              Precision in Thought.
              <br />
              <span className="text-[#42C4E5]">Purpose in Engineering.</span>
            </p>
          </div>
          <div className="font-mono-tech text-[11.5px] text-[#CAD8E6] border border-white/15 bg-[#091827]/70 px-4 py-2.5 rounded-[6px]">
            TITLE BLOCK REF // LEO-CE-WEB-DEMO
          </div>
        </div>
      </div>

      {/* Main Title-Block Grid */}
      <div className="leo-container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Block */}
        <div className="lg:col-span-4 space-y-4">
          <BrandLogo theme="dark" size="footer" href="#home" />
          <p className="font-heading text-[16px] text-[#42C4E5] font-medium">
            {BRAND_CONFIG.tagline}
          </p>
          <p className="text-[14.5px] leading-[1.65] text-[#CAD8E6] max-w-sm">
            A multidisciplinary civil engineering consultancy demonstration showcasing
            technical expertise, structural concepts, infrastructure planning and
            coordinated engineering approaches.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="lg:col-span-2">
          <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#42C4E5] mb-4">
            Quick Navigation
          </h3>
          <ul className="space-y-2.5 text-[14.5px]">
            {FOOTER_QUICK_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[#CAD8E6] hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Engineering Disciplines */}
        <div className="lg:col-span-3">
          <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#42C4E5] mb-4">
            Engineering Disciplines
          </h3>
          <ul className="space-y-2.5 text-[14.5px] text-[#CAD8E6]">
            {FOOTER_DISCIPLINES.map((item) => (
              <li key={item}>
                <a href="#expertise" className="hover:text-white transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social Placeholders */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#42C4E5]">
            Contact Information (Demo)
          </h3>
          <ul className="space-y-2 text-[14.5px] text-[#CAD8E6]">
            <li>{BRAND_CONFIG.contact.officeLocation}</li>
            <li className="font-mono-tech text-[13.5px] text-white">
              {BRAND_CONFIG.contact.phoneDisplay}
            </li>
            <li>{BRAND_CONFIG.contact.emailDisplay}</li>
            <li>Monday – Saturday: 9 AM – 6 PM</li>
          </ul>

          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#CAD8E6]/80 mb-2.5">
              Social Channels (Demo Placeholders)
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_PLACEHOLDERS.map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  aria-label={`${name} placeholder (inactive in demonstration)`}
                  title={`${name} — demonstration placeholder`}
                  className="w-9 h-9 rounded-[6px] border border-white/20 bg-[#091827]/70 text-[#CAD8E6] flex items-center justify-center hover:border-[#42C4E5] hover:text-[#42C4E5] cursor-default"
                >
                  <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Demonstration Notice & Legal Row */}
      <div className="leo-container pb-10 space-y-6">
        <div className="p-4 sm:p-5 rounded-[6px] bg-[#091827]/80 border border-white/15 text-[13px] leading-[1.6] text-[#CAD8E6]">
          {BRAND_CONFIG.demonstration.footerNotice}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/12 text-[13.5px] text-[#CAD8E6]">
          <p className="m-0">
            © {currentYear} {BRAND_CONFIG.businessName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalDialog('privacy')}
              className="hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => setLegalDialog('terms')}
              className="hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#42C4E5]">
              Demonstration Website
            </span>
          </div>
        </div>
      </div>

      {/* Mandatory Permanent Developer Attribution at Absolute Bottom */}
      <DeveloperCredit />

      <LegalDemoDialog type={legalDialog} onClose={() => setLegalDialog(null)} />
    </footer>
  );
}
