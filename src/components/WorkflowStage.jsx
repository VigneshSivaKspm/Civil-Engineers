import {
  Phone,
  FileCheck2,
  MapPin,
  DraftingCompass,
  Layers3,
  ClipboardCheck,
  ShieldCheck,
  HardHat,
} from 'lucide-react';

const ICON_MAP = {
  Phone,
  FileCheck2,
  MapPin,
  DraftingCompass,
  Layers3,
  ClipboardCheck,
  ShieldCheck,
  HardHat,
};

export default function WorkflowStage({ item, delay = 0 }) {
  const Icon = ICON_MAP[item.icon] || DraftingCompass;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="relative bg-white border border-[#D4DEE8] rounded-[8px] p-5 sm:p-6 hover:border-[#2457F5]/60 transition-colors"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9EEF3]">
        <span className="font-mono-tech text-[11.5px] font-semibold text-[#2457F5]">
          STAGE {item.stage}
        </span>
        <span className="w-8 h-8 rounded-[6px] bg-[#E8F0FC] text-[#10243A] flex items-center justify-center">
          <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        </span>
      </div>

      <h3 className="font-heading font-semibold text-[18px] text-[#10243A] mt-3.5 leading-snug">
        {item.title}
      </h3>

      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#586779]">
        {item.description}
      </p>

      <span className="inline-block mt-4 font-mono-tech text-[10.5px] text-[#586779] tracking-[0.1em]">
        {item.code}
      </span>
    </div>
  );
}
