import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';

export default function Testimonials() {
  return (
    <section
      id="perspectives"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            label="16 / CLIENT PERSPECTIVES"
            title={'Clarity Creates\nBetter Collaboration.'}
            description="The following fictional perspectives illustrate the type of communication and technical guidance clients may value when working with engineering consultants."
          />
        </div>

        <div data-aos="fade-up" data-aos-delay="80">
          <TestimonialCarousel />
        </div>
      </div>
    </section>
  );
}
