import { useState } from 'react';
import { ENGINEERING_DELIVERABLES } from '../data/deliverables';
import { BRAND_CONFIG } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import DocumentPreview from '../components/DocumentPreview';
import DocumentDialog from '../components/DocumentDialog';
import DemoNotice from '../components/DemoNotice';

export default function EngineeringDeliverables() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <section
      id="deliverables"
      className="leo-section bg-[#E9EEF3]/65 border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-aos="fade-up">
          <SectionHeading
            label="05 / TECHNICAL DOCUMENTATION"
            title={'Clarity in Every Drawing.\nPurpose in Every Document.'}
            description="Professional engineering coordination relies on clearly structured information, defined responsibilities and appropriate project documentation."
          />

          <div className="shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.12em] px-3.5 py-2 rounded-[6px] bg-white border border-[#D4DEE8] text-[#C96B37]">
            {BRAND_CONFIG.demonstration.watermarkText}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGINEERING_DELIVERABLES.map((item, idx) => (
            <div key={item.id} data-aos="fade-up" data-aos-delay={(idx % 4) * 70}>
              <DocumentPreview deliverable={item} onPreview={setSelectedDoc} />
            </div>
          ))}
        </div>

        <DemoNotice
          text="All technical deliverable previews are illustrative demonstration templates only. No certified engineering drawings, downloadable documents or construction instructions are generated."
        />
      </div>

      <DocumentDialog
        deliverable={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
    </section>
  );
}
