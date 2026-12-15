import { Check } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import ImageWithFallback from '../components/ImageWithFallback';

const CORE_PRINCIPLES = [
  'Technical Integrity',
  'Responsible Engineering',
  'Coordinated Design',
  'Transparent Documentation',
  'Professional Collaboration',
];

export default function About() {
  return (
    <section id="about" className="leo-section bg-white border-b border-[#D4DEE8]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Asymmetric Editorial Visual Composition */}
          <div data-aos="fade-right" className="lg:col-span-6 relative">
            <div className="relative rounded-[8px] overflow-hidden border border-[#D4DEE8] bg-[#E9EEF3]">
              <div className="aspect-[7/5]">
                <ImageWithFallback
                  src="/assets/images/engineering/consultancy-studio.jpg"
                  alt="Engineering consultancy workspace showing studio design coordination and plans"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#D4DEE8] flex items-center justify-between text-[11px] font-mono-tech text-[#586779]">
                <span>DOC // CONSULTANCY STUDIO CONTEXT</span>
                <span>ILLUSTRATIVE RESOURCE</span>
              </div>
            </div>

            {/* Overlapping Blue Reference-Number Panel + Smaller Conceptual Model */}
            <div className="mt-4 sm:mt-0 sm:grid sm:grid-cols-12 gap-4 sm:-mt-12 sm:px-4 relative z-10 items-end">
              <div className="sm:col-span-6 bg-[#10243A] text-white p-5 rounded-[6px] border border-[#42C4E5]/30 shadow-lg">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5]">
                  REF // LEO-PHILOSOPHY-02
                </span>
                <p className="font-heading font-semibold text-[18px] mt-1.5 leading-snug">
                  Analysis, Design Coordination &amp; Technical Clarity
                </p>
              </div>

              <div className="hidden sm:block sm:col-span-6 bg-white rounded-[6px] border border-[#D4DEE8] p-2.5 shadow-lg">
                <div className="aspect-[16/10] rounded-[4px] overflow-hidden bg-[#F8FAFC]">
                  <img
                    src="/assets/illustrations/foundation-concept.svg"
                    alt="Conceptual foundation coordination diagram"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="block mt-1.5 font-mono-tech text-[10px] text-[#586779] text-center">
                  CONCEPTUAL SUBSTRUCTURE INTERFACE
                </span>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div data-aos="fade-left" className="lg:col-span-6 space-y-6">
            <SectionHeading
              label="02 / OUR ENGINEERING PHILOSOPHY"
              title={'Engineering Begins\nWith Understanding.'}
            />

            <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.68] text-[#586779]">
              <p>
                At <strong className="text-[#10243A]">{BRAND_CONFIG.businessName}</strong>, we
                represent a multidisciplinary consultancy approach focused on understanding
                technical challenges before developing engineering solutions.
              </p>
              <p>
                Every building and infrastructure project requires careful consideration of its
                intended use, site conditions, structural requirements, functional objectives
                and long-term performance.
              </p>
              <p>
                Our demonstration philosophy combines engineering analysis, thoughtful design
                coordination, technical documentation and professional collaboration throughout
                the project lifecycle.
              </p>
            </div>

            {/* Mission & Vision Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-[6px] bg-[#F8FAFC] border border-[#D4DEE8]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#2457F5]">
                  Mission
                </span>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#202C39]">
                  To showcase civil engineering solutions grounded in technical understanding,
                  responsible design and coordinated professional practice.
                </p>
              </div>
              <div className="p-5 rounded-[6px] bg-[#F8FAFC] border border-[#D4DEE8]">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#2457F5]">
                  Vision
                </span>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#202C39]">
                  To represent a modern engineering consultancy that supports functional,
                  resilient and thoughtfully planned built environments.
                </p>
              </div>
            </div>

            {/* Core Principles */}
            <div className="pt-2">
              <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#10243A] mb-3">
                Core Consultancy Principles
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {CORE_PRINCIPLES.map((principle) => (
                  <li
                    key={principle}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#E8F0FC]/70 border border-[#CAD8E6] text-[13.5px] font-semibold text-[#10243A]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#2457F5] stroke-[2.2]" aria-hidden="true" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <PrimaryButton href="#our-approach" variant="secondary" icon="right">
                Understand Our Approach
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
