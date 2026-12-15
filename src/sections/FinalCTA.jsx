import PrimaryButton from '../components/PrimaryButton';

export default function FinalCTA() {
  return (
    <section
      aria-label="Engineering Consultation Call to Action"
      className="relative overflow-hidden bg-blueprint-dark text-white dark-surface py-20 sm:py-28 border-b border-[#42C4E5]/20"
    >
      {/* Large Conceptual Structural Wireframe Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#42C4E5" strokeWidth="1" fill="none">
          <polygon points="180,420 600,480 1020,420 600,360" />
          <polygon points="240,320 600,380 960,320 600,260" />
          <polygon points="240,210 600,270 960,210 600,150" />
          <polygon points="240,100 600,160 960,100 600,40" />
          <line x1="240" y1="100" x2="240" y2="420" />
          <line x1="600" y1="160" x2="600" y2="480" />
          <line x1="960" y1="100" x2="960" y2="420" />
          <line x1="600" y1="40" x2="600" y2="360" strokeDasharray="6 6" />
        </g>
      </svg>

      <div className="leo-container relative z-10 text-center max-w-4xl mx-auto space-y-6" data-aos="fade-up">
        <p className="font-mono-tech text-[12px] tracking-[0.22em] uppercase text-[#42C4E5] m-0">
          ANALYSE / DESIGN / COORDINATE
        </p>

        <h2 className="font-heading font-bold type-section text-white">
          Great Structures Begin
          <br />
          With Great Engineering.
        </h2>

        <p className="text-[16.5px] sm:text-[18.5px] leading-[1.68] text-[#CAD8E6] max-w-2xl mx-auto">
          Explore how thoughtful technical planning, professional coordination and
          responsible engineering can support the development of better-built
          environments.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <PrimaryButton href="#consultation" variant="dark" icon="upRight">
            Discuss Your Engineering Project
          </PrimaryButton>
          <PrimaryButton href="#expertise" variant="darkOutline" icon="right">
            Explore Our Capabilities
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
