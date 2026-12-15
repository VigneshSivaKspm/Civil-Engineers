import { useState, useEffect } from 'react';
import { ArrowUpRight, FileCheck2, Info, CheckCircle2 } from 'lucide-react';
import { ENGINEERING_SERVICES } from '../data/services';
import SectionHeading from '../components/SectionHeading';

const PROJECT_TYPES = [
  'Residential Building',
  'Commercial Building',
  'Industrial Facility',
  'Institutional Building',
  'Infrastructure Development',
  'Existing Building Assessment',
  'Land Development',
  'Other Project Type',
];

const PROJECT_LOCATIONS = [
  'Coimbatore',
  'Chennai',
  'Erode',
  'Salem',
  'Tiruppur',
  'Madurai',
  'Trichy',
  'Hosur',
  'Gobichettipalayam',
  'Other Location — Demo',
];

const PROJECT_SCALES = [
  'Small Residential Project',
  'Medium Residential Project',
  'Large Residential Development',
  'Commercial Development',
  'Industrial Development',
  'Infrastructure Project',
  'Existing Structure Assessment',
  'Not Yet Determined',
];

const PROJECT_STAGES = [
  'Initial Planning',
  'Architectural Concept',
  'Site Investigation',
  'Engineering Design',
  'Construction Stage',
  'Existing Building Review',
  'Not Yet Determined',
];

const AVAILABLE_DOCS = [
  'Architectural Drawings',
  'Site Survey Information',
  'Geotechnical Report',
  'Existing Structural Drawings',
  'Preliminary Project Information',
  'No Documentation Yet',
];

const CONSULTATION_PRINCIPLES = [
  'Understand the Requirements',
  'Identify Relevant Technical Inputs',
  'Define the Consultancy Scope',
];

export default function Consultation({ preselectedService }) {
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [serviceRequired, setServiceRequired] = useState(
    preselectedService || ENGINEERING_SERVICES[0].name
  );
  const [location, setLocation] = useState(PROJECT_LOCATIONS[0]);
  const [scale, setScale] = useState(PROJECT_SCALES[1]);
  const [stage, setStage] = useState(PROJECT_STAGES[0]);
  const [selectedDocs, setSelectedDocs] = useState([AVAILABLE_DOCS[0]]);
  const [previewTriggered, setPreviewTriggered] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
      setPreviewTriggered(false);
    }
  }, [preselectedService]);

  const toggleDoc = (doc) => {
    setPreviewTriggered(false);
    setSelectedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPreviewTriggered(true);
  };

  return (
    <section
      id="consultation"
      className="leo-section bg-blueprint-grid border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="15 / TECHNICAL CONSULTATION"
            title={"Let's Understand\nYour Engineering Challenge."}
            description="Preview how an engineering consultation may begin by identifying the project type, technical discipline, available information and intended consultancy scope."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Panel: Conceptual Technical Document Illustration & Principles */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <div className="engineering-dossier-sheet rounded-[8px] p-6 bg-white space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#D4DEE8]">
                <span className="font-mono-tech text-[11.5px] text-[#2457F5] uppercase tracking-[0.12em]">
                  BRIEF STRUCTURE // INTAKE-01
                </span>
                <FileCheck2 className="w-4 h-4 text-[#10243A]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { code: '01', title: 'Project Requirements', desc: 'Usage, typology & scale' },
                  { code: '02', title: 'Site Information', desc: 'Location & ground context' },
                  { code: '03', title: 'Engineering Discipline', desc: 'Primary technical scope' },
                  { code: '04', title: 'Expected Deliverables', desc: 'Drawings, review or brief' },
                ].map((box) => (
                  <div
                    key={box.code}
                    className="p-3.5 rounded-[6px] bg-[#F8FAFC] border border-[#D4DEE8]"
                  >
                    <span className="font-mono-tech text-[10.5px] text-[#2457F5]">
                      BLOCK {box.code}
                    </span>
                    <p className="font-heading font-semibold text-[14.5px] text-[#10243A] mt-1">
                      {box.title}
                    </p>
                    <p className="text-[12.5px] text-[#586779] mt-0.5">{box.desc}</p>
                  </div>
                ))}
              </div>

              {/* Current Demo Selection Summary */}
              <div className="p-4 rounded-[6px] bg-[#10243A] text-white space-y-2">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#42C4E5]">
                  ACTIVE DEMO PREVIEW SELECTION
                </span>
                <p className="text-[14px] text-[#E8F0FC] m-0">
                  <strong className="text-white">Discipline:</strong> {serviceRequired}
                </p>
                <p className="text-[13.5px] text-[#CAD8E6] m-0">
                  {projectType} • {location} • {stage}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#D4DEE8] rounded-[8px] p-6 space-y-3">
              <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#10243A]">
                Consultation Principles
              </h3>
              <ul className="space-y-2.5">
                {CONSULTATION_PRINCIPLES.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-[15px] font-semibold text-[#10243A]"
                  >
                    <span className="font-mono-tech text-[11.5px] w-7 h-7 rounded bg-[#E8F0FC] text-[#2457F5] flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Panel: Engineering Consultation Brief (Frontend Demo Only) */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="engineering-dossier-sheet rounded-[8px] p-6 sm:p-8 bg-white space-y-6"
              noValidate
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D4DEE8]">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#2457F5]">
                    INTERACTIVE DEMONSTRATION FORM
                  </span>
                  <h3 className="font-heading font-semibold text-[24px] text-[#10243A] mt-0.5">
                    Engineering Consultation Brief
                  </h3>
                </div>
                <span className="font-mono-tech text-[10.5px] px-2.5 py-1 rounded bg-[#C96B37]/12 text-[#A75224] border border-[#C96B37]/30">
                  DEMO ONLY
                </span>
              </div>

              {/* Mandatory Visible Demo Notice */}
              <div
                role="note"
                className="flex items-start gap-2.5 p-3.5 rounded-[6px] bg-[#E8F0FC]/70 border border-[#CAD8E6] text-[13.5px] text-[#10243A]"
              >
                <Info className="w-4 h-4 text-[#2457F5] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Demo interface only. Please do not provide personal or
                  project-confidential information.
                </span>
              </div>

              {/* Non-Editable Personal Placeholders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Full Name <span className="font-normal text-[#586779]">(Placeholder)</span>
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    value="Sample Client Name"
                    readOnly
                    disabled
                    aria-disabled="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-[#E9EEF3]/70 text-[#586779] text-[14px] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Mobile Number <span className="font-normal text-[#586779]">(Placeholder)</span>
                  </label>
                  <input
                    id="demo-mobile"
                    type="text"
                    value="+91 XXXXX XXXXX"
                    readOnly
                    disabled
                    aria-disabled="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-[#E9EEF3]/70 text-[#586779] text-[14px] cursor-not-allowed font-mono-tech"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Email Address <span className="font-normal text-[#586779]">(Placeholder)</span>
                  </label>
                  <input
                    id="demo-email"
                    type="text"
                    value="client@example.demo"
                    readOnly
                    disabled
                    aria-disabled="true"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-[#E9EEF3]/70 text-[#586779] text-[14px] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Predefined Non-Personal Interactive Selections */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-project-type"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="demo-project-type"
                    value={projectType}
                    onChange={(e) => {
                      setProjectType(e.target.value);
                      setPreviewTriggered(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] text-[14.5px] focus:border-[#2457F5]"
                  >
                    {PROJECT_TYPES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-service"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Engineering Service Required
                  </label>
                  <select
                    id="demo-service"
                    value={serviceRequired}
                    onChange={(e) => {
                      setServiceRequired(e.target.value);
                      setPreviewTriggered(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] text-[14.5px] focus:border-[#2457F5]"
                  >
                    {ENGINEERING_SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.name}>
                        {srv.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-location"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Preferred Project Location
                  </label>
                  <select
                    id="demo-location"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setPreviewTriggered(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] text-[14.5px] focus:border-[#2457F5]"
                  >
                    {PROJECT_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-scale"
                    className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                  >
                    Approximate Project Scale
                  </label>
                  <select
                    id="demo-scale"
                    value={scale}
                    onChange={(e) => {
                      setScale(e.target.value);
                      setPreviewTriggered(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] text-[14.5px] focus:border-[#2457F5]"
                  >
                    {PROJECT_SCALES.map((sc) => (
                      <option key={sc} value={sc}>
                        {sc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-stage"
                  className="block text-[13.5px] font-semibold text-[#10243A] mb-1.5"
                >
                  Current Project Stage
                </label>
                <select
                  id="demo-stage"
                  value={stage}
                  onChange={(e) => {
                    setStage(e.target.value);
                    setPreviewTriggered(false);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-white text-[#10243A] text-[14.5px] focus:border-[#2457F5]"
                >
                  {PROJECT_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Available Technical Documentation Checkboxes */}
              <fieldset>
                <legend className="text-[13.5px] font-semibold text-[#10243A] mb-2.5">
                  Available Technical Documentation (Select illustrative inputs)
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AVAILABLE_DOCS.map((doc) => {
                    const checked = selectedDocs.includes(doc);
                    return (
                      <label
                        key={doc}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-[6px] border text-[13.5px] cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#E8F0FC] border-[#2457F5] text-[#10243A] font-semibold'
                            : 'bg-[#F8FAFC] border-[#D4DEE8] text-[#586779]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(doc)}
                          className="w-4 h-4 accent-[#2457F5]"
                        />
                        <span>{doc}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Non-editable Additional Requirements Demonstration Content */}
              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-[13px] font-semibold text-[#10243A] mb-1.5"
                >
                  Additional Requirements <span className="font-normal text-[#586779]">(Read-only demo text)</span>
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  readOnly
                  disabled
                  aria-disabled="true"
                  value="Sample demonstration note: Coordinating preliminary architectural concepts, site information and scope clarity prior to engineering review."
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#D4DEE8] bg-[#E9EEF3]/70 text-[#586779] text-[13.5px] resize-none cursor-not-allowed"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="group w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-[6px] bg-[#2457F5] text-white font-semibold text-[15px] hover:bg-[#1C47D6] transition-colors cursor-pointer"
                >
                  <span>Preview Technical Consultation</span>
                  <ArrowUpRight className="w-[18px] h-[18px] leo-btn-arrow" aria-hidden="true" />
                </button>
              </div>

              {previewTriggered && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 sm:p-5 rounded-[6px] bg-[#10243A] text-white border border-[#42C4E5]/40 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#42C4E5] font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>DEMONSTRATION PREVIEW CONFIRMED</span>
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[#E8F0FC] m-0">
                    This is an engineering consultancy website demonstration. No
                    information has been submitted, no technical assessment has been
                    performed and no consultation has been scheduled.
                  </p>
                  <p className="font-mono-tech text-[11.5px] text-[#CAD8E6] pt-1 m-0">
                    SELECTED SCOPE: {serviceRequired} ({projectType} • {location} • {scale})
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
