import { TEAM_PROFILES, TEAM_DISCLAIMER } from '../data/team';
import SectionHeading from '../components/SectionHeading';
import EngineerProfile from '../components/EngineerProfile';
import DemoNotice from '../components/DemoNotice';

export default function EngineeringTeam() {
  const leadProfiles = TEAM_PROFILES.slice(0, 2);
  const specialistProfiles = TEAM_PROFILES.slice(2);

  return (
    <section
      id="team"
      className="leo-section bg-white border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="12 / PROFESSIONAL DISCIPLINES"
            title={'Different Expertise.\nOne Engineering Perspective.'}
            description="Explore illustrative professional roles involved in multidisciplinary civil engineering consultancy."
          />
        </div>

        {/* Editorial Asymmetric Profile Directory: 2 Lead Profiles + 3 Specialist Profiles */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {leadProfiles.map((member, idx) => (
              <EngineerProfile key={member.id} member={member} index={idx} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {specialistProfiles.map((member, idx) => (
              <EngineerProfile key={member.id} member={member} index={idx + 2} />
            ))}
          </div>
        </div>

        <DemoNotice text={TEAM_DISCLAIMER} />
      </div>
    </section>
  );
}
