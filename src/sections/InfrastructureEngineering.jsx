import SectionHeading from '../components/SectionHeading';
import InfrastructureExplorer from '../components/InfrastructureExplorer';

export default function InfrastructureEngineering() {
  return (
    <section
      id="infrastructure"
      className="leo-section bg-blueprint-dark text-white dark-surface border-b border-[#42C4E5]/20"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="08 / CONNECTED ENVIRONMENTS"
            title={'Engineering the Spaces\nBetween Structures.'}
            description="Civil infrastructure contributes to the accessibility, functionality and long-term operation of residential, commercial, institutional and industrial developments."
            dark
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <InfrastructureExplorer />
        </div>
      </div>
    </section>
  );
}
