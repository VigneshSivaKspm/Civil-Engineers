import { useEffect, useRef } from 'react';
import { X, CheckCircle2, MapPin } from 'lucide-react';
import { CASE_STUDIES_DISCLAIMER } from '../data/caseStudies';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import ImageWithFallback from './ImageWithFallback';
import DemoNotice from './DemoNotice';

export default function CaseStudyDialog({ study, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useBodyScrollLock(Boolean(study));

  useEffect(() => {
    if (!study) return;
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
  }, [study, onClose]);

  if (!study) return null;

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
        aria-labelledby="case-study-dialog-title"
        className="w-full max-w-3xl bg-white rounded-[8px] border border-[#D4DEE8] shadow-2xl overflow-hidden my-auto"
      >
        <div className="px-6 py-4 bg-[#10243A] text-white flex items-center justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5]">
              {study.ref} // {study.category}
            </span>
            <h3 id="case-study-dialog-title" className="font-heading font-semibold text-[22px] mt-0.5">
              {study.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study dialog"
            className="w-10 h-10 rounded-[6px] border border-white/25 text-white flex items-center justify-center hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
          <div className="aspect-[16/9] rounded-[6px] overflow-hidden border border-[#D4DEE8] bg-[#E9EEF3]">
            <ImageWithFallback
              src={study.image}
              alt={study.alt}
              className="w-full h-full object-cover"
            />
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-[6px] bg-[#F8FAFC] border border-[#D4DEE8] text-[14px]">
            <div>
              <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">Location</dt>
              <dd className="font-semibold text-[#10243A] mt-0.5 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C96B37]" aria-hidden="true" />
                {study.location}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">Type</dt>
              <dd className="font-semibold text-[#10243A] mt-0.5">{study.buildingType}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">Sample Scale</dt>
              <dd className="font-semibold text-[#10243A] mt-0.5">{study.scale}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">Demo Stage</dt>
              <dd className="font-semibold text-[#10243A] mt-0.5">{study.stage}</dd>
            </div>
          </dl>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#2457F5]">
                Engineering Challenge
              </h4>
              <p className="mt-2 text-[15.5px] leading-[1.65] text-[#202C39]">
                {study.challenge}
              </p>
            </div>
            <div>
              <h4 className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#2457F5]">
                Illustrative Approach
              </h4>
              <p className="mt-2 text-[15.5px] leading-[1.65] text-[#202C39]">
                {study.approach}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#10243A]">
              Conceptual Demonstration Deliverables
            </h4>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {study.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 p-3 rounded-[6px] bg-[#F8FAFC] border border-[#D4DEE8] text-[13.5px] text-[#202C39]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#28785D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <DemoNotice text={CASE_STUDIES_DISCLAIMER} />
        </div>
      </div>
    </div>
  );
}
