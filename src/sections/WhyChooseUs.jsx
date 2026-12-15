import { LEO_DIFFERENTIATORS } from '../data/digitalCapabilities';
import SectionHeading from '../components/SectionHeading';

export default function WhyChooseUs() {
  const leftColumn = LEO_DIFFERENTIATORS.slice(0, 4);
  const rightColumn = LEO_DIFFERENTIATORS.slice(4, 8);

  return (
    <section
      id="why-leo"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="13 / THE LEO DIFFERENCE"
            title={'Engineering That Looks\nBeyond the Obvious.'}
            description="Our demonstration consultancy philosophy focuses on understanding requirements, coordinating technical information and supporting informed engineering decisions."
          />
        </div>

        {/* Alternating 3-Zone Editorial Grid: 4 Left | Central Conceptual Visual | 4 Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Four Differentiators */}
          <div className="lg:col-span-4 space-y-4">
            {leftColumn.map((item, idx) => (
              <div
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="p-5 rounded-[8px] bg-[#F8FAFC] border border-[#D4DEE8]"
              >
                <span className="font-mono-tech text-[11.5px] font-semibold text-[#2457F5]">
                  {item.number}
                </span>
                <h3 className="font-heading font-semibold text-[18px] text-[#10243A] mt-1">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#586779]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Large Conceptual Engineering Illustration */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-4">
            <div className="engineering-dossier-sheet rounded-[8px] p-4 bg-[#E8F0FC]/45">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#CAD8E6]">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#10243A]">
                  FIG-03 // INTEGRATED THINKING
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#2457F5]">
                  CONCEPTUAL
                </span>
              </div>
              <div className="aspect-[4/5] rounded-[4px] overflow-hidden bg-white border border-[#D4DEE8] flex items-center justify-center p-2">
                <img
                  src="/assets/illustrations/structural-model.svg"
                  alt="Conceptual multi-storey structural engineering system model"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 font-mono-tech text-[10.5px] text-[#586779] text-center m-0">
                ILLUSTRATIVE MODEL — NOT FOR CONSTRUCTION
              </p>
            </div>
          </div>

          {/* Right Four Supporting Differentiators */}
          <div className="lg:col-span-4 space-y-4">
            {rightColumn.map((item, idx) => (
              <div
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="p-5 rounded-[8px] bg-[#F8FAFC] border border-[#D4DEE8]"
              >
                <span className="font-mono-tech text-[11.5px] font-semibold text-[#2457F5]">
                  {item.number}
                </span>
                <h3 className="font-heading font-semibold text-[18px] text-[#10243A] mt-1">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#586779]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
