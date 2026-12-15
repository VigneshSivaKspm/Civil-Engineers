import {
  DEMONSTRATION_STATISTICS,
  STATISTICS_DISCLAIMER,
} from '../data/statistics';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function Statistics() {
  return (
    <section
      aria-label="Consultancy Demonstration Statistics"
      className="leo-section bg-blueprint-dark text-white dark-surface border-b border-[#42C4E5]/20"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="BENCHMARK OVERVIEW // DEMO"
            title={'Engineering Expertise\nat a Glance.'}
            dark
          />
        </div>

        {/* Open Horizontal Blueprint-Lined Layout */}
        <div className="border-y border-[#42C4E5]/25 divide-y lg:divide-y-0 lg:divide-x divide-[#42C4E5]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {DEMONSTRATION_STATISTICS.map((stat, idx) => (
            <div
              key={stat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 75}
              className="py-7 lg:py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#42C4E5]">
                {stat.ref}
              </span>

              <div className="mt-4">
                <p className="font-heading font-bold type-stat text-white">
                  {stat.value}
                </p>
                <p className="mt-2 font-heading font-semibold text-[16.5px] text-[#E8F0FC] leading-snug">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#CAD8E6]/85">
                  {stat.note}
                </p>
              </div>
            </div>
          ))}
        </div>

        <DemoNotice text={STATISTICS_DISCLAIMER} dark />
      </div>
    </section>
  );
}
