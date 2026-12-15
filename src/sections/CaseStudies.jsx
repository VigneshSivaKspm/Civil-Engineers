import { useState, useMemo } from 'react';
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORIES,
  CASE_STUDIES_DISCLAIMER,
} from '../data/caseStudies';
import SectionHeading from '../components/SectionHeading';
import CategoryTabs from '../components/CategoryTabs';
import CaseStudyCard from '../components/CaseStudyCard';
import CaseStudyDialog from '../components/CaseStudyDialog';
import DemoNotice from '../components/DemoNotice';

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState(CASE_STUDY_CATEGORIES[0]);
  const [selectedStudy, setSelectedStudy] = useState(null);

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'All Studies') return CASE_STUDIES;
    return CASE_STUDIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const featuredStudy = filteredStudies[0];
  const remainingStudies = filteredStudies.slice(1);

  return (
    <section
      id="case-studies"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-10">
        <div className="space-y-7" data-aos="fade-up">
          <SectionHeading
            label="06 / ENGINEERING APPLICATIONS"
            title={'Different Challenges.\nThoughtful Engineering.'}
            description="Explore fictional engineering consultancy scenarios representing a range of structural, civil and infrastructure requirements."
          />

          <CategoryTabs
            categories={CASE_STUDY_CATEGORIES}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
            label="Filter case studies by engineering discipline"
          />
        </div>

        {/* Featured First Case Study */}
        {featuredStudy && (
          <div data-aos="fade-up">
            <CaseStudyCard
              study={featuredStudy}
              featured
              onOpen={setSelectedStudy}
            />
          </div>
        )}

        {/* Remaining Case Studies in Clean Two-Column Index */}
        {remainingStudies.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingStudies.map((study, idx) => (
              <div key={study.id} data-aos="fade-up" data-aos-delay={(idx % 3) * 70}>
                <CaseStudyCard study={study} onOpen={setSelectedStudy} />
              </div>
            ))}
          </div>
        )}

        <DemoNotice text={CASE_STUDIES_DISCLAIMER} />
      </div>

      <CaseStudyDialog
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
}
