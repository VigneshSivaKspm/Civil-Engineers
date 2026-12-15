import { ArrowRight, ArrowDown, ArrowLeft } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/workflow';
import SectionHeading from '../components/SectionHeading';
import WorkflowStage from '../components/WorkflowStage';

export default function EngineeringWorkflow() {
  const firstRow = WORKFLOW_STAGES.slice(0, 4);
  const secondRow = WORKFLOW_STAGES.slice(4, 8);
  const secondRowSerpentine = [...secondRow].reverse();

  return (
    <section
      id="our-approach"
      className="leo-section bg-[#E9EEF3]/60 border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            label="11 / OUR CONSULTANCY PROCESS"
            title={'From Technical Questions\nto Coordinated Solutions.'}
            description="A structured eight-stage project lifecycle illustrating how consultancy inputs, engineering concepts and reviews align progressively."
          />
          <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#586779] shrink-0">
            STAGES 01 → 08 // LIFECYCLE SEQUENCE
          </span>
        </div>

        {/* Desktop Serpentine Workflow Diagram (Stages 1->4 L-to-R, Turn Down, Stages 5->8 R-to-L) */}
        <div className="hidden lg:block space-y-5">
          {/* Row 1: 01 -> 02 -> 03 -> 04 */}
          <div className="grid grid-cols-4 gap-5 relative">
            {firstRow.map((item, idx) => (
              <div key={item.stage} className="relative">
                <WorkflowStage item={item} delay={idx * 75} />
                {idx < 3 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 w-3 h-3 flex items-center justify-center text-[#2457F5]"
                  >
                    <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Serpentine Turn Connector on the Right */}
          <div className="grid grid-cols-4 gap-5">
            <div className="col-start-4 flex justify-center">
              <div
                aria-hidden="true"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F0FC] border border-[#CAD8E6] text-[#2457F5]"
              >
                <span className="font-mono-tech text-[10px]">NEXT PHASE</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[2.2]" />
              </div>
            </div>
          </div>

          {/* Row 2: 08 <- 07 <- 06 <- 05 */}
          <div className="grid grid-cols-4 gap-5 relative">
            {secondRowSerpentine.map((item, idx) => (
              <div key={item.stage} className="relative">
                <WorkflowStage item={item} delay={(3 - idx) * 75 + 100} />
                {idx < 3 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 w-3 h-3 flex items-center justify-center text-[#2457F5]"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile Vertical Process Sequence */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WORKFLOW_STAGES.map((item, idx) => (
            <WorkflowStage key={item.stage} item={item} delay={(idx % 2) * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
