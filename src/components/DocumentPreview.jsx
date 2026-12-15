import { Eye, FileText } from 'lucide-react';

export default function DocumentPreview({ deliverable, onPreview }) {
  return (
    <article className="engineering-dossier-sheet rounded-[8px] flex flex-col justify-between p-6 transition-all duration-200 hover:border-[#2457F5]/60">
      <div>
        {/* Dossier Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E9EEF3]">
          <span className="font-mono-tech text-[12px] font-semibold px-2.5 py-1 rounded bg-[#10243A] text-white">
            {deliverable.ref}
          </span>
          <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#586779]">
            {deliverable.category}
          </span>
        </div>

        {/* Miniature Technical Sheet Preview */}
        <div className="mt-4 h-28 rounded-[4px] bg-[#F8FAFC] border border-[#D4DEE8] p-3 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#CAD8E6] pb-1.5 mb-2">
            <span className="font-mono-tech text-[9.5px] text-[#586779]">
              {deliverable.sheetType}
            </span>
            <FileText className="w-3.5 h-3.5 text-[#2457F5]" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-3/4 bg-[#CAD8E6] rounded-full" />
            <div className="h-1.5 w-1/2 bg-[#D4DEE8] rounded-full" />
            <div className="h-1.5 w-5/6 bg-[#CAD8E6] rounded-full" />
          </div>
          <span
            aria-hidden="true"
            className="absolute right-2 bottom-1.5 font-mono-tech text-[9px] tracking-[0.1em] text-[#C96B37]/80"
          >
            DEMO SPEC
          </span>
        </div>

        <h3 className="font-heading font-semibold text-[19px] text-[#10243A] mt-4">
          {deliverable.title}
        </h3>
        <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#586779]">
          {deliverable.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E9EEF3]">
        <button
          type="button"
          onClick={() => onPreview(deliverable)}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[6px] border border-[#10243A] text-[#10243A] text-[14px] font-semibold hover:bg-[#10243A] hover:text-white transition-colors cursor-pointer"
        >
          <Eye className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          <span>Preview Document</span>
        </button>
      </div>
    </article>
  );
}
