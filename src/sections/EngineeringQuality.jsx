import { Check, ShieldCheck } from 'lucide-react';
import { QUALITY_REVIEW_PRINCIPLES } from '../data/digitalCapabilities';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function EngineeringQuality() {
  return (
    <section
      id="quality"
      className="leo-section bg-blueprint-grid border-b border-[#D4DEE8]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative + Quality Checklist Visual + Photo */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <SectionHeading
              label="09 / TECHNICAL RESPONSIBILITY"
              title={'Quality Through\nStructured Engineering.'}
              description="Appropriate engineering quality management involves clear design information, coordinated reviews, documented decisions and professional responsibility."
            />

            <div className="engineering-dossier-sheet rounded-[8px] overflow-hidden">
              <div className="aspect-[5/6] bg-[#E9EEF3] overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/engineering/quality-review.jpg"
                  alt="Technical architectural and engineering drawing sheet reviewed for coordination"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 bg-[#10243A] text-white flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#42C4E5]">
                  DOCUMENT VERIFICATION PROTOCOL
                </span>
                <ShieldCheck className="w-4 h-4 text-[#42C4E5]" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Right Large Technical Review Checklist */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white border border-[#D4DEE8] rounded-[8px] divide-y divide-[#E9EEF3] shadow-[0_10px_28px_-14px_rgba(16,36,58,0.1)]">
              <div className="px-6 py-4 bg-[#F8FAFC] flex items-center justify-between border-b border-[#D4DEE8]">
                <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#10243A]">
                  SIX REVIEW PRINCIPLES // QA-MATRIX
                </span>
                <span className="font-mono-tech text-[11px] text-[#28785D]">
                  STRUCTURED REVIEW
                </span>
              </div>

              {QUALITY_REVIEW_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.number}
                  data-aos="fade-up"
                  data-aos-delay={idx * 65}
                  className="p-5 sm:p-6 flex items-start gap-4 sm:gap-5"
                >
                  <div className="w-10 h-10 rounded-[6px] bg-[#E8F0FC] border border-[#CAD8E6] text-[#2457F5] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-[#2457F5]">
                        STAGE {item.number} // {item.ref}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-[19px] text-[#10243A] mt-1">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[#586779]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <DemoNotice
              text="Real engineering projects must follow applicable statutory standards, local building regulations and qualified professional assessment. This section illustrates conceptual quality processes without claiming formal certification or regulatory accreditation."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
