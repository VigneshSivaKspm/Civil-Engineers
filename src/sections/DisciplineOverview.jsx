import { Layers3, Building2, Mountain, Network, ArrowUpRight } from 'lucide-react';

const DISCIPLINES = [
  {
    number: '01',
    title: 'Structural Engineering',
    description: 'Understanding and coordinating structural performance.',
    Icon: Layers3,
    href: '#structural-lab',
  },
  {
    number: '02',
    title: 'Civil Engineering',
    description: 'Planning functional built environments.',
    Icon: Building2,
    href: '#expertise',
  },
  {
    number: '03',
    title: 'Geotechnical Coordination',
    description: 'Understanding ground and site conditions.',
    Icon: Mountain,
    href: '#geotechnical',
  },
  {
    number: '04',
    title: 'Infrastructure Engineering',
    description: 'Supporting connected and functional developments.',
    Icon: Network,
    href: '#infrastructure',
  },
];

export default function DisciplineOverview() {
  return (
    <section
      aria-label="Engineering Discipline Overview"
      className="bg-[#091827] text-white dark-surface border-b border-[#42C4E5]/20"
    >
      <div className="leo-container py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#42C4E5]/25">
          {DISCIPLINES.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <a
                key={item.number}
                href={item.href}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group block py-6 sm:p-6 lg:px-7 lg:py-3 transition-colors hover:bg-[#10243A]/75 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-heading font-bold text-[34px] leading-none text-[#42C4E5]/85">
                    {item.number}
                  </span>
                  <div className="flex items-center gap-2">
                    <Icon
                      className="w-5 h-5 text-[#42C4E5] stroke-[1.6]"
                      aria-hidden="true"
                    />
                    <ArrowUpRight
                      className="w-4 h-4 text-[#CAD8E6] opacity-70 group-hover:opacity-100 group-hover:text-[#42C4E5] transition-all leo-btn-arrow"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <h2 className="font-heading font-semibold text-[19px] text-white mt-4 group-hover:text-[#42C4E5] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#CAD8E6]">
                  {item.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
