import {
  Boxes,
  DraftingCompass,
  ChartNoAxesCombined,
  Calculator,
  MapPin,
  Layers3,
} from 'lucide-react';
import { DIGITAL_CAPABILITIES } from '../data/digitalCapabilities';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

const ICON_MAP = {
  Boxes,
  DraftingCompass,
  ChartNoAxesCombined,
  Calculator,
  MapPin,
  Layers3,
};

export default function DigitalEngineering() {
  return (
    <section
      id="digital-engineering"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div data-aos="fade-right" className="lg:col-span-5">
            <SectionHeading
              label="10 / DIGITAL ENGINEERING"
              title={'Traditional Engineering.\nModern Digital Thinking.'}
              description="Digital tools support engineering visualisation, technical documentation, information coordination and the communication of complex design concepts."
            />
          </div>

          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="engineering-dossier-sheet rounded-[8px] overflow-hidden">
              <div className="aspect-[16/10] bg-[#E9EEF3] overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/digital-engineering/workstation.jpg"
                  alt="Digital engineering CAD and BIM 3D building information coordination view"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#D4DEE8] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-[#586779]">
                <span>DIGITAL WORKFLOW // MODEL &amp; DRAWING COORDINATION</span>
                <span className="text-[#2457F5]">ILLUSTRATIVE CAPABILITY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIGITAL_CAPABILITIES.map((cap, idx) => {
            const Icon = ICON_MAP[cap.icon] || Boxes;
            return (
              <div
                key={cap.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 75}
                className="p-6 rounded-[8px] bg-[#F8FAFC] border border-[#D4DEE8] hover:border-[#2457F5]/60 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D4DEE8]">
                  <span className="font-mono-tech text-[11.5px] text-[#2457F5]">
                    {cap.code}
                  </span>
                  <Icon className="w-5 h-5 text-[#10243A] stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-[19.5px] text-[#10243A] mt-4">
                  {cap.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.62] text-[#586779]">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

        <DemoNotice
          text="Illustrative digital capabilities only. Engineering software outputs require qualified human verification, judgement and compliance with project requirements."
          compact
        />
      </div>
    </section>
  );
}
