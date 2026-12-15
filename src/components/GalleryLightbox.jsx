import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import ImageWithFallback from './ImageWithFallback';

export default function GalleryLightbox({ items, currentIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  const isOpen = currentIndex >= 0 && currentIndex < items.length;
  const item = isOpen ? items[currentIndex] : null;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll('button:not([disabled])');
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
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091827]/90 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        className="w-full max-w-4xl bg-[#10243A] border border-[#42C4E5]/30 rounded-[8px] overflow-hidden shadow-2xl text-white"
      >
        <div className="px-5 py-3.5 border-b border-white/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tech text-[11.5px] text-[#42C4E5] shrink-0">
              {item.ref}
            </span>
            <h3 id="lightbox-title" className="font-heading font-semibold text-[17px] truncate">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono-tech text-[12px] text-[#CAD8E6]">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="w-10 h-10 rounded-[6px] border border-white/25 flex items-center justify-center hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="bg-[#091827] flex items-center justify-center max-h-[65vh] overflow-hidden">
          <ImageWithFallback
            src={item.image}
            alt={item.alt}
            className="max-h-[65vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
          <div>
            <p className="text-[14.5px] text-[#E8F0FC]">{item.caption}</p>
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#42C4E5] mt-1 inline-block">
              {item.kind} — {item.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onNavigate((currentIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="w-10 h-10 rounded-[6px] border border-white/25 flex items-center justify-center hover:bg-[#2457F5] hover:border-[#2457F5] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % items.length)}
              aria-label="Next image"
              className="w-10 h-10 rounded-[6px] border border-white/25 flex items-center justify-center hover:bg-[#2457F5] hover:border-[#2457F5] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
