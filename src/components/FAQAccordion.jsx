import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { ENGINEERING_FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(ENGINEERING_FAQS[0].id);

  return (
    <div className="divide-y divide-[#D4DEE8] border-y border-[#D4DEE8]">
      {ENGINEERING_FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;
        return (
          <div key={item.id} className="bg-white">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full text-left py-5 px-2 sm:px-3 flex items-start justify-between gap-4 cursor-pointer group"
              >
                <span className="flex items-start gap-3.5">
                  <span className="font-mono-tech text-[12px] text-[#2457F5] mt-1 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading font-semibold text-[17.5px] sm:text-[18.5px] text-[#10243A] group-hover:text-[#2457F5] transition-colors leading-snug">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`w-8 h-8 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#2457F5] border-[#2457F5] text-white'
                      : 'bg-[#F8FAFC] border-[#D4DEE8] text-[#10243A]'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <Plus className="w-4 h-4 stroke-[2]" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pl-9 sm:pl-11 pr-4 text-[15.5px] leading-[1.68] text-[#586779]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
