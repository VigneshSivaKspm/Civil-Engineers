import { Check } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function EngineerProfile({ member, index = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index * 80}
      className="engineering-dossier-sheet rounded-[8px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
    >
      <div className="sm:col-span-5 bg-[#E8F0FC] border-b sm:border-b-0 sm:border-r border-[#D4DEE8] aspect-[4/5] sm:aspect-auto overflow-hidden">
        <ImageWithFallback
          src={member.portraitSvg}
          alt={`Illustrative editorial profile graphic for fictional consultant ${member.name}`}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between bg-white">
        <div>
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E9EEF3]">
            <span className="font-mono-tech text-[11px] text-[#2457F5]">
              {member.ref}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#586779]">
              FICTIONAL PROFILE
            </span>
          </div>

          <h3 className="font-heading font-semibold text-[21px] text-[#10243A] mt-3">
            {member.name}
          </h3>
          <p className="text-[14.5px] font-semibold text-[#2457F5] mt-0.5">
            {member.role}
          </p>

          <ul className="mt-4 space-y-2">
            {member.responsibilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[14px] text-[#202C39]"
              >
                <Check
                  className="w-4 h-4 text-[#28785D] shrink-0 mt-0.5 stroke-[2]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 pt-3 border-t border-[#E9EEF3] font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#586779]">
          DISCIPLINE: {member.discipline}
        </p>
      </div>
    </article>
  );
}
