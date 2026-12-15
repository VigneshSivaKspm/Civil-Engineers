import { useEffect, useRef } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export default function DocumentDialog({ deliverable, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useBodyScrollLock(Boolean(deliverable));

  useEffect(() => {
    if (!deliverable) return;
    const prevFocused = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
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
  }, [deliverable, onClose]);

  if (!deliverable) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091827]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="doc-dialog-title"
        className="w-full max-w-2xl bg-white rounded-[8px] border border-[#D4DEE8] shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Title Block */}
        <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5] block">
              {deliverable.ref} // {deliverable.sheetType}
            </span>
            <h3 id="doc-dialog-title" className="font-heading font-semibold text-[20px] mt-0.5">
              {deliverable.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close document preview"
            className="w-10 h-10 rounded-[6px] border border-white/25 text-white flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Watermarked Sheet Body */}
        <div className="p-6 sm:p-8 demo-watermark-diagonal bg-blueprint-grid relative">
          <div
            aria-hidden="true"
            className="inset-0 absolute flex items-center justify-center pointer-events-none z-10"
          >
            <div className="demo-watermark-stamp px-5 py-2 text-[14px] sm:text-[18px] font-bold tracking-[0.16em] text-center">
              {BRAND_CONFIG.demonstration.watermarkText}
            </div>
          </div>

          <div className="relative z-20 bg-white/92 border border-[#D4DEE8] rounded-[6px] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D4DEE8] text-[12px] font-mono-tech text-[#586779]">
              <span>CONSULTANCY: {BRAND_CONFIG.businessName.toUpperCase()}</span>
              <span>REV: {deliverable.revisionNote}</span>
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#202C39]">
              {deliverable.description}. Below is the illustrative structure of sections
              typically coordinated in this deliverable format:
            </p>

            <ul className="mt-4 space-y-2.5">
              {deliverable.contents.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14.5px] text-[#10243A]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#2457F5] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-4 border-t border-[#D4DEE8] text-[13px] leading-[1.55] text-[#A75224] bg-[#C96B37]/8 rounded p-3.5">
              <strong className="font-mono-tech text-[11px] uppercase tracking-[0.1em] block mb-1">
                {BRAND_CONFIG.demonstration.watermarkText}
              </strong>
              <span>{deliverable.disclaimer}</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-[#D4DEE8] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 py-2 rounded-[6px] bg-[#10243A] text-white text-[14px] font-semibold hover:bg-[#2457F5] transition-colors cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
