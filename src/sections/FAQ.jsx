import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section
      id="faq"
      className="leo-section bg-[#F8FAFC] border-b border-[#D4DEE8]"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Heading + Conceptual Technical Drawing Sheet */}
          <div data-aos="fade-right" className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <SectionHeading
              label="17 / ENGINEERING QUESTIONS"
              title={'Engineering Clarity\nStarts With Questions.'}
              description="Common questions surrounding civil consultancy roles, structural planning, site investigations and technical documentation."
            />

            <div className="hidden lg:block engineering-dossier-sheet rounded-[8px] p-4 bg-white">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E9EEF3]">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#586779]">
                  REF // FOUNDATION CONCEPT
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#2457F5]">
                  ILLUSTRATIVE
                </span>
              </div>
              <img
                src="/assets/illustrations/foundation-concept.svg"
                alt="Conceptual foundation cross-section reference diagram"
                className="w-full h-auto block rounded-[4px]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Accessible FAQ Accordion */}
          <div data-aos="fade-left" className="lg:col-span-7 bg-white border border-[#D4DEE8] rounded-[8px] p-4 sm:p-6">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
