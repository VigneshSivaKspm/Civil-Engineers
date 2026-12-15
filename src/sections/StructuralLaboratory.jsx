import SectionHeading from '../components/SectionHeading';
import StructuralLayerViewer from '../components/StructuralLayerViewer';

export default function StructuralLaboratory() {
  return (
    <section
      id="structural-lab"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="04 / UNDERSTANDING STRUCTURES"
            title={'See the Engineering\nBehind the Structure.'}
            description="Explore conceptual visualisations of the systems that contribute to the planning and performance of buildings."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <StructuralLayerViewer />
        </div>
      </div>
    </section>
  );
}
