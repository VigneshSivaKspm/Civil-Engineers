import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SAMPLE_TESTIMONIALS, TESTIMONIALS_DISCLAIMER } from '../data/testimonials';
import DemoNotice from './DemoNotice';

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const current = SAMPLE_TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length);
  const next = () =>
    setIndex((i) => (i + 1) % SAMPLE_TESTIMONIALS.length);

  return (
    <div className="engineering-dossier-sheet rounded-[8px] p-6 sm:p-10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E9EEF3]">
        <div className="flex items-center gap-3">
          <span className="font-mono-tech text-[12px] px-2.5 py-1 rounded bg-[#E8F0FC] text-[#2457F5]">
            {current.ref}
          </span>
          <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#586779]">
            FICTIONAL PERSPECTIVE // {current.projectCategory}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous client perspective"
            className="w-10 h-10 rounded-[6px] border border-[#D4DEE8] text-[#10243A] flex items-center justify-center hover:border-[#2457F5] hover:text-[#2457F5] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next client perspective"
            className="w-10 h-10 rounded-[6px] border border-[#D4DEE8] text-[#10243A] flex items-center justify-center hover:border-[#2457F5] hover:text-[#2457F5] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-1">
          <Quote className="w-9 h-9 text-[#2457F5] stroke-[1.5]" aria-hidden="true" />
        </div>

        <div className="lg:col-span-11">
          <blockquote className="font-heading text-[22px] sm:text-[28px] leading-[1.35] text-[#10243A]">
            “{current.quote}”
          </blockquote>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="w-10 h-[2px] bg-[#2457F5]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[16px] text-[#10243A]">
                  — {current.clientLabel}
                </p>
                <p className="font-mono-tech text-[11.5px] text-[#586779] uppercase tracking-[0.1em]">
                  {current.projectCategory} (Fictional Demonstration)
                </p>
              </div>
            </div>

            {/* Numerical Slide Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Select sample perspective">
              {SAMPLE_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  onClick={() => setIndex(idx)}
                  className={`w-9 h-9 rounded-[6px] font-mono-tech text-[12px] border cursor-pointer transition-colors ${
                    idx === index
                      ? 'bg-[#10243A] text-white border-[#10243A]'
                      : 'bg-[#F8FAFC] text-[#586779] border-[#D4DEE8] hover:border-[#2457F5]'
                  }`}
                >
                  {item.number}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <DemoNotice text={TESTIMONIALS_DISCLAIMER} compact />
    </div>
  );
}
