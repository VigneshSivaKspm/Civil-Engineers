import SectionHeading from '../components/SectionHeading';
import EngineeringServiceTabs from '../components/EngineeringServiceTabs';

export default function EngineeringServices({ onSelectServiceForConsultation }) {
  return (
    <section
      id="expertise"
      className="leo-section bg-[#F8FAFC] border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="03 / ENGINEERING DISCIPLINES"
            title={'Expertise Across\nEvery Technical Dimension.'}
            description="Explore an integrated range of engineering disciplines covering structural systems, site conditions, civil infrastructure and project documentation."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <EngineeringServiceTabs
            onSelectServiceForConsultation={onSelectServiceForConsultation}
          />
        </div>
      </div>
    </section>
  );
}
