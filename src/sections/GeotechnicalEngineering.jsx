import {
  GEOTECHNICAL_CONSIDERATIONS,
  GEOTECHNICAL_DISCLAIMER,
} from '../data/geotechnical';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';
import ImageWithFallback from '../components/ImageWithFallback';

export default function GeotechnicalEngineering() {
  return (
    <section
      id="geotechnical"
      className="leo-section bg-[#F8FAFC] border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Heading + Ground Cross-Section + Field Photo */}
          <div data-aos="fade-right" className="lg:col-span-6 space-y-6">
            <SectionHeading
              label="07 / BELOW THE SURFACE"
              title={'Better Decisions Begin\nWith Understanding the Ground.'}
              description="Site-specific ground conditions are an important consideration in civil and structural engineering. Appropriate investigation and professional interpretation help inform foundation and site development decisions."
            />

            <div className="engineering-dossier-sheet rounded-[8px] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#D4DEE8] flex items-center justify-between text-[11px] font-mono-tech text-[#586779]">
                <span>FIG-02 // CONCEPTUAL GROUND STRATA SECTION</span>
                <span className="text-[#C96B37]">NO UNIVERSAL VALUES</span>
              </div>
              <div className="p-3 bg-white">
                <img
                  src="/assets/illustrations/ground-cross-section.svg"
                  alt="Conceptual geotechnical ground cross-section with borehole investigation points and soil layers"
                  className="w-full h-auto block rounded-[4px]"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white border border-[#D4DEE8] rounded-[8px] p-3">
              <div className="sm:col-span-5 aspect-[4/3] rounded-[4px] overflow-hidden bg-[#E9EEF3]">
                <ImageWithFallback
                  src="/assets/images/geotechnical/soil-investigation.jpg"
                  alt="Geotechnical site drilling rig performing subsurface investigation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 px-2 py-1">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#C96B37]">
                  FIELD COORDINATION CONTEXT
                </span>
                <h3 className="font-heading font-semibold text-[18px] text-[#10243A] mt-1">
                  Coordinated Subsurface Review
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#586779]">
                  Subsurface sampling, water-table observations and laboratory testing
                  parameters are specified and interpreted by qualified geotechnical
                  specialists per site.
                </p>
              </div>
            </div>
          </div>

          {/* Right Six Investigation Considerations */}
          <div data-aos="fade-left" className="lg:col-span-6 space-y-5">
            <div className="border-t-2 border-[#10243A] bg-white border-x border-b border-[#D4DEE8] rounded-b-[8px] divide-y divide-[#E9EEF3]">
              <div className="px-6 py-4 bg-[#F8FAFC] flex items-center justify-between">
                <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#10243A]">
                  SIX INVESTIGATION CONSIDERATIONS
                </span>
                <span className="font-mono-tech text-[11px] text-[#2457F5]">
                  GEO-CHECKLIST
                </span>
              </div>

              {GEOTECHNICAL_CONSIDERATIONS.map((item) => (
                <div key={item.id} className="px-6 py-5 flex items-start gap-4">
                  <span className="font-mono-tech text-[12px] font-semibold px-2.5 py-1 rounded bg-[#E8F0FC] text-[#2457F5] shrink-0 mt-0.5">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="font-heading font-semibold text-[19px] text-[#10243A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.6] text-[#586779]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <DemoNotice text={GEOTECHNICAL_DISCLAIMER} />
          </div>
        </div>
      </div>
    </section>
  );
}
