import { BRAND_CONFIG } from '../config/brand';
import PrimaryButton from '../components/PrimaryButton';
import TechnicalLabel from '../components/TechnicalLabel';
import TechnicalAnnotation from '../components/TechnicalAnnotation';
import ImageWithFallback from '../components/ImageWithFallback';

const HERO_PRINCIPLES = [
  { code: 'P-01', text: 'Analysis Before Execution' },
  { code: 'P-02', text: 'Design With Purpose' },
  { code: 'P-03', text: 'Engineering With Responsibility' },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Engineering Intelligence Canvas"
      className="relative bg-blueprint-grid border-b border-[#D4DEE8] overflow-hidden scroll-mt-24"
    >
      {/* Subtle Cobalt Vertical Accent Element */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-6 xl:left-10 top-12 bottom-24 w-[3px] bg-gradient-to-b from-[#2457F5] via-[#2457F5]/40 to-transparent hero-reveal-grid"
      />

      <div className="leo-container pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-12 lg:min-h-[780px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
          {/* Upper-Left Headline & Narrative */}
          <div className="lg:col-span-6 space-y-6 relative z-10">
            <div className="hero-reveal-1">
              <TechnicalLabel text="ENGINEERING CONSULTANCY / 01" />
            </div>

            <div className="hero-reveal-2">
              <h1 className="font-heading font-bold type-hero text-[#10243A]">
                Better Engineering.
                <br />
                <span className="text-[#2457F5]">Stronger Possibilities.</span>
              </h1>
            </div>

            <div className="hero-reveal-3 space-y-6">
              <p className="text-[16.5px] sm:text-[18.5px] leading-[1.65] text-[#586779] max-w-[54ch]">
                {BRAND_CONFIG.businessName} brings together structural design, civil
                engineering consultancy, site assessment and infrastructure planning to
                demonstrate how thoughtful engineering can support better-built environments.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <PrimaryButton href="#expertise" variant="primary" icon="upRight">
                  Explore Our Expertise
                </PrimaryButton>
                <PrimaryButton href="#case-studies" variant="secondary" icon="right">
                  View Engineering Case Studies
                </PrimaryButton>
              </div>
            </div>
          </div>

          {/* Right: Conceptual 3D Structural Illustration + Overlapping Architectural Inset */}
          <div className="lg:col-span-6 relative hero-reveal-model">
            <div className="relative rounded-[8px] border border-[#D4DEE8] bg-white p-3 sm:p-4 shadow-[0_18px_46px_-22px_rgba(16,36,58,0.22)]">
              {/* Top Dossier Strip */}
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E9EEF3]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#10243A]">
                  FIG-01 // ENGINEERING INTELLIGENCE CANVAS
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#2457F5]">
                  TAMIL NADU DEMO
                </span>
              </div>

              <div className="relative">
                <div className="aspect-[5/4] rounded-[4px] overflow-hidden bg-[#F8FAFC] border border-[#E9EEF3]">
                  <img
                    src="/assets/illustrations/structural-model.svg"
                    alt="Conceptual three-dimensional structural building model showing columns, slabs, beams and foundation plane"
                    className="w-full h-full object-contain"
                    fetchPriority="high"
                  />
                </div>

                {/* Overlapping Architectural Photography Inset */}
                <div className="hidden sm:block absolute -bottom-4 -left-4 w-[42%] max-w-[230px] rounded-[6px] overflow-hidden border-2 border-white shadow-[0_14px_30px_-10px_rgba(16,36,58,0.32)] bg-[#10243A]">
                  <div className="aspect-[6/5]">
                    <ImageWithFallback
                      src="/assets/images/hero/architectural-building.jpg"
                      alt="Contemporary concrete and glass commercial building architecture"
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-2.5 py-1.5 bg-[#10243A] text-white font-mono-tech text-[9.5px] tracking-[0.1em] uppercase">
                    ARCHITECTURAL CONTEXT
                  </div>
                </div>

                {/* Desktop Technical Annotation Callouts */}
                <div className="hidden md:block">
                  <div className="absolute top-4 right-3 hero-reveal-annot-1">
                    <TechnicalAnnotation
                      code="A-01"
                      label="Structural Systems"
                      accent="cobalt"
                    />
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2 -right-3 hero-reveal-annot-2">
                    <TechnicalAnnotation
                      code="A-02"
                      label="Integrated Design"
                      accent="cyan"
                    />
                  </div>
                  <div className="absolute bottom-5 right-4 hero-reveal-annot-3">
                    <TechnicalAnnotation
                      code="A-03"
                      label="Foundation Concepts"
                      accent="orange"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-[#E9EEF3] flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono-tech text-[11px] text-[#C96B37] m-0">
                  Conceptual Structural Model — Not for Construction.
                </p>
                <span className="font-mono-tech text-[10.5px] text-[#586779]">
                  {BRAND_CONFIG.businessName}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Engineering Discipline / Principles Strip */}
        <div className="mt-10 lg:mt-12 pt-6 border-t border-[#CAD8E6]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {HERO_PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="flex items-center gap-3 bg-white/80 border border-[#D4DEE8] rounded-[6px] px-4 py-3"
              >
                <span className="font-mono-tech text-[11.5px] font-semibold text-[#2457F5]">
                  {item.code}
                </span>
                <span className="w-[1px] h-4 bg-[#CAD8E6]" aria-hidden="true" />
                <span className="font-heading font-semibold text-[14.5px] text-[#10243A]">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
