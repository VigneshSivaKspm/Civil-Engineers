import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { INFRASTRUCTURE_AREAS } from '../data/infrastructure';
import ImageWithFallback from './ImageWithFallback';

export default function InfrastructureExplorer() {
  const [selectedId, setSelectedId] = useState(INFRASTRUCTURE_AREAS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(INFRASTRUCTURE_AREAS[0].id);

  const activeArea =
    INFRASTRUCTURE_AREAS.find((a) => a.id === selectedId) || INFRASTRUCTURE_AREAS[0];

  return (
    <div>
      {/* Desktop Interactive Masterplan + Annotation Overlay */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 relative rounded-[8px] overflow-hidden border border-[#42C4E5]/30 bg-[#091827]">
          <div className="aspect-[16/10] relative">
            <ImageWithFallback
              src="/assets/illustrations/infrastructure-concept.svg"
              alt="Conceptual civil infrastructure masterplan with interactive discipline points"
              className="w-full h-full object-cover"
            />
            {INFRASTRUCTURE_AREAS.map((area) => {
              const active = area.id === selectedId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedId(area.id)}
                  aria-pressed={active}
                  style={{ left: `${area.coords.x}%`, top: `${area.coords.y}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border text-[12.5px] font-semibold transition-all cursor-pointer shadow-lg ${
                    active
                      ? 'bg-[#2457F5] text-white border-[#42C4E5] scale-105 z-20'
                      : 'bg-[#10243A]/95 text-[#E8F0FC] border-[#42C4E5]/45 hover:border-[#42C4E5] z-10'
                  }`}
                >
                  <span className="font-mono-tech text-[10.5px] text-[#42C4E5]">
                    {area.number}
                  </span>
                  <span className="whitespace-nowrap">{area.title}</span>
                </button>
              );
            })}
          </div>
          <div className="px-5 py-3 bg-[#091827] border-t border-[#42C4E5]/20 flex items-center justify-between text-[11.5px] font-mono-tech text-[#CAD8E6]">
            <span>SELECT AN ANNOTATION NODE TO INSPECT INFRASTRUCTURE SCOPE</span>
            <span className="text-[#42C4E5]">{activeArea.refCode}</span>
          </div>
        </div>

        {/* Selected Infrastructure Detail Panel */}
        <div className="lg:col-span-4 rounded-[8px] bg-[#10243A] border border-[#42C4E5]/30 p-7 text-white space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[12px] text-[#42C4E5] tracking-[0.12em]">
              {activeArea.refCode} // AREA {activeArea.number}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#42C4E5]" aria-hidden="true" />
          </div>

          <h3 className="font-heading font-semibold text-[26px] leading-[1.2]">
            {activeArea.title}
          </h3>

          <p className="text-[15.5px] leading-[1.65] text-[#CAD8E6]">
            {activeArea.description}
          </p>

          <div className="pt-4 border-t border-white/15">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5] mb-3">
              Coordination Considerations
            </h4>
            <ul className="space-y-2.5">
              {activeArea.focusPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-[14.5px] text-white">
                  <Check className="w-4 h-4 text-[#42C4E5] shrink-0 mt-1" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2">
            {INFRASTRUCTURE_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedId(area.id)}
                className={`px-2.5 py-1 rounded font-mono-tech text-[11px] cursor-pointer transition-colors ${
                  area.id === selectedId
                    ? 'bg-[#2457F5] text-white'
                    : 'bg-[#091827] text-[#CAD8E6] hover:text-white'
                }`}
              >
                {area.number}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Accessible List / Accordion */}
      <div className="lg:hidden space-y-3">
        <div className="rounded-[8px] overflow-hidden border border-[#42C4E5]/30 mb-4">
          <ImageWithFallback
            src="/assets/illustrations/infrastructure-concept.svg"
            alt="Conceptual civil infrastructure masterplan diagram"
            className="w-full h-auto block"
          />
        </div>

        {INFRASTRUCTURE_AREAS.map((area) => {
          const isOpen = mobileOpenId === area.id;
          return (
            <div
              key={area.id}
              className="rounded-[8px] bg-[#10243A] border border-[#42C4E5]/25 overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenId(isOpen ? '' : area.id)}
                className="w-full text-left px-4 py-4 flex items-center justify-between gap-3 text-white cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono-tech text-[12px] text-[#42C4E5]">
                    {area.number}
                  </span>
                  <span className="font-heading font-semibold text-[16.5px]">
                    {area.title}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#42C4E5] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 border-t border-white/10 text-[#CAD8E6] space-y-3">
                  <p className="text-[14.5px] leading-[1.6]">{area.description}</p>
                  <ul className="space-y-1.5">
                    {area.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-[13.5px] text-white">
                        <Check className="w-3.5 h-3.5 text-[#42C4E5]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
