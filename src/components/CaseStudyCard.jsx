import { ArrowUpRight, MapPin } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function CaseStudyCard({ study, featured = false, onOpen }) {
  if (featured) {
    return (
      <article className="engineering-dossier-sheet rounded-[8px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative bg-[#E9EEF3] min-h-[280px] sm:min-h-[340px] overflow-hidden group">
          <ImageWithFallback
            src={study.image}
            alt={study.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#10243A]/92 text-white">
              {study.ref}
            </span>
            <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded bg-white/95 text-[#2457F5] border border-[#D4DEE8]">
              FICTIONAL CASE STUDY
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#586779]">
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.1em] text-[#2457F5]">
                {study.category}
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C96B37]" aria-hidden="true" />
                {study.location}
              </span>
            </div>

            <h3 className="font-heading font-semibold text-[26px] sm:text-[30px] leading-[1.18] text-[#10243A] mt-3">
              {study.title}
            </h3>

            <dl className="mt-5 grid grid-cols-2 gap-3 py-4 border-y border-[#E9EEF3] text-[13.5px]">
              <div>
                <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">
                  Illustrative Scale
                </dt>
                <dd className="font-semibold text-[#10243A] mt-0.5">{study.scale}</dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[10.5px] uppercase text-[#586779]">
                  Demo Stage
                </dt>
                <dd className="font-semibold text-[#10243A] mt-0.5">{study.stage}</dd>
              </div>
            </dl>

            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#586779]">
              {study.challenge}
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpen(study)}
              className="group inline-flex items-center gap-2.5 min-h-[48px] px-5 py-2.5 rounded-[6px] bg-[#2457F5] text-white font-semibold text-[14.5px] hover:bg-[#1C47D6] transition-colors cursor-pointer"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-4 h-4 leo-btn-arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="engineering-dossier-sheet rounded-[8px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#2457F5]/60 group">
      <div>
        <div className="aspect-[4/3] bg-[#E9EEF3] relative overflow-hidden">
          <ImageWithFallback
            src={study.image}
            alt={study.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#10243A]/92 text-white">
            {study.ref}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="font-mono-tech uppercase tracking-[0.08em] text-[#2457F5]">
              {study.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#586779]">
              <MapPin className="w-3.5 h-3.5 text-[#C96B37]" aria-hidden="true" />
              {study.location}
            </span>
          </div>

          <h3 className="font-heading font-semibold text-[21px] leading-[1.25] text-[#10243A] mt-2.5">
            {study.title}
          </h3>

          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#586779]">
            {study.challenge}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E9EEF3] flex items-center justify-between gap-3">
        <span className="font-mono-tech text-[11.5px] text-[#586779]">
          SCALE: {study.scale}
        </span>
        <button
          type="button"
          onClick={() => onOpen(study)}
          className="group/btn inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2457F5] hover:text-[#10243A] cursor-pointer py-1"
        >
          <span>Read Case Study</span>
          <ArrowUpRight className="w-4 h-4 leo-btn-arrow" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
