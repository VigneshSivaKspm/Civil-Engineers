import { useState } from 'react';
import {
  Layers3,
  Blocks,
  Mountain,
  Building2,
  ScanLine,
  Crosshair,
  ClipboardList,
  HardHat,
  Droplets,
  Route,
  Boxes,
  Workflow,
  ChevronDown,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { ENGINEERING_SERVICES } from '../data/services';
import ImageWithFallback from './ImageWithFallback';

const ICON_MAP = {
  Layers3,
  Blocks,
  Mountain,
  Building2,
  ScanLine,
  Crosshair,
  ClipboardList,
  HardHat,
  Droplets,
  Route,
  Boxes,
  Workflow,
};

export default function EngineeringServiceTabs({ onSelectServiceForConsultation }) {
  const [selectedId, setSelectedId] = useState(ENGINEERING_SERVICES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(ENGINEERING_SERVICES[0].id);

  const activeService =
    ENGINEERING_SERVICES.find((s) => s.id === selectedId) || ENGINEERING_SERVICES[0];
  const ActiveIcon = ICON_MAP[activeService.icon] || Layers3;

  const handleExploreClick = (serviceName) => {
    if (onSelectServiceForConsultation) {
      onSelectServiceForConsultation(serviceName);
    }
    const target = document.getElementById('consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Desktop Interactive Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Vertical Navigation */}
        <div
          role="tablist"
          aria-label="Engineering Consultancy Disciplines"
          aria-orientation="vertical"
          className="lg:col-span-4 border border-[#D4DEE8] rounded-[8px] bg-white divide-y divide-[#E9EEF3] overflow-hidden"
        >
          {ENGINEERING_SERVICES.map((service) => {
            const isSelected = service.id === selectedId;
            const Icon = ICON_MAP[service.icon] || Layers3;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => setSelectedId(service.id)}
                className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#10243A] text-white border-l-4 border-l-[#2457F5]'
                    : 'bg-white text-[#202C39] hover:bg-[#F8FAFC]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono-tech text-[11px] shrink-0 ${
                      isSelected ? 'text-[#42C4E5]' : 'text-[#586779]'
                    }`}
                  >
                    {service.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 stroke-[1.6] ${
                      isSelected ? 'text-[#42C4E5]' : 'text-[#2457F5]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[14.5px] font-semibold truncate">
                    {service.name}
                  </span>
                </span>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#42C4E5] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Large Technical Content Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeService.id}`}
          aria-labelledby={`tab-${activeService.id}`}
          className="lg:col-span-8 engineering-dossier-sheet rounded-[8px] overflow-hidden"
        >
          {/* Dossier Header Bar */}
          <div className="px-7 py-4 bg-[#F8FAFC] border-b border-[#D4DEE8] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[12px] px-2.5 py-1 rounded bg-[#10243A] text-white">
                {activeService.code}
              </span>
              <span className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#586779]">
                {activeService.discipline}
              </span>
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#C96B37]">
              ILLUSTRATIVE SCOPE
            </span>
          </div>

          <div className="p-7 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
            <div className="md:col-span-7">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] bg-[#E8F0FC] text-[#2457F5] mb-4">
                <ActiveIcon className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>

              <h3 className="font-heading font-semibold text-[28px] leading-[1.2] text-[#10243A]">
                {activeService.name}
              </h3>

              <p className="mt-3.5 text-[16.5px] leading-[1.68] text-[#586779]">
                {activeService.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E9EEF3]">
                <h4 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#10243A] mb-3.5">
                  Illustrative Service Areas
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeService.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#202C39]"
                    >
                      <Check
                        className="w-4 h-4 text-[#2457F5] shrink-0 mt-1 stroke-[2]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => handleExploreClick(activeService.name)}
                  className="group inline-flex items-center gap-2.5 min-h-[50px] px-6 py-3 rounded-[6px] bg-[#2457F5] text-white font-semibold text-[15px] hover:bg-[#1C47D6] transition-colors cursor-pointer"
                >
                  <span>{activeService.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-[18px] h-[18px] stroke-[1.75] leo-btn-arrow"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="border border-[#D4DEE8] rounded-[6px] overflow-hidden bg-[#F8FAFC]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={activeService.image}
                    alt={activeService.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-3.5 py-2.5 border-t border-[#D4DEE8] bg-white flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] text-[#586779] uppercase tracking-[0.1em]">
                    {activeService.isConceptualIllustration
                      ? 'CONCEPTUAL DIAGRAM'
                      : 'ILLUSTRATIVE PHOTO'}
                  </span>
                  <span className="font-mono-tech text-[10.5px] text-[#2457F5]">
                    {activeService.code}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Structured Service Index Beneath Explorer */}
      <div className="hidden lg:block mt-10 pt-8 border-t border-[#D4DEE8]">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#586779]">
            COMPLETE DISCIPLINE INDEX — 12 CONSULTANCY AREAS
          </span>
          <span className="font-mono-tech text-[11.5px] text-[#586779]">
            Click any reference to inspect scope
          </span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {ENGINEERING_SERVICES.map((service) => {
            const isSelected = service.id === selectedId;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedId(service.id)}
                className={`text-left px-3.5 py-2.5 rounded-[6px] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#2457F5] bg-[#E8F0FC] text-[#10243A]'
                    : 'border-[#D4DEE8] bg-white text-[#586779] hover:border-[#2457F5]/60 hover:text-[#10243A]'
                }`}
              >
                <span className="font-mono-tech text-[10.5px] block text-[#2457F5]">
                  {service.code}
                </span>
                <span className="text-[13.5px] font-semibold block truncate mt-0.5">
                  {service.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Accessible Accordion */}
      <div className="lg:hidden space-y-3">
        {ENGINEERING_SERVICES.map((service) => {
          const isOpen = mobileOpenId === service.id;
          const Icon = ICON_MAP[service.icon] || Layers3;
          return (
            <div
              key={service.id}
              className="border border-[#D4DEE8] rounded-[8px] bg-white overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-panel-${service.id}`}
                onClick={() => setMobileOpenId(isOpen ? '' : service.id)}
                className={`w-full text-left px-4 py-4 flex items-center justify-between gap-3 cursor-pointer ${
                  isOpen ? 'bg-[#10243A] text-white' : 'bg-white text-[#10243A]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono-tech text-[11px] shrink-0 ${
                      isOpen ? 'text-[#42C4E5]' : 'text-[#2457F5]'
                    }`}
                  >
                    {service.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isOpen ? 'text-[#42C4E5]' : 'text-[#2457F5]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-heading font-semibold text-[16px] leading-snug">
                    {service.name}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#42C4E5]' : 'text-[#586779]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`mobile-panel-${service.id}`}
                  className="p-4 sm:p-5 space-y-4 border-t border-[#D4DEE8]"
                >
                  <p className="text-[15px] leading-[1.65] text-[#586779]">
                    {service.description}
                  </p>
                  <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#D4DEE8]">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <ul className="space-y-2">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-[14px] text-[#202C39]"
                      >
                        <Check
                          className="w-4 h-4 text-[#2457F5] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleExploreClick(service.name)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#2457F5] text-white font-semibold text-[14.5px] cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
