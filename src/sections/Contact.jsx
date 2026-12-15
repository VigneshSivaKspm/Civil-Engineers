import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import SectionHeading from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';
import { SOCIAL_PLACEHOLDERS } from '../components/SocialIcons';

export default function Contact() {
  return (
    <section
      id="contact"
      className="leo-section bg-white"
    >
      <div className="leo-container space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            label="18 / CONTACT OUR CONSULTANCY"
            title={'Every Engineering Project\nBegins With a Discussion.'}
            description="Illustrative consultancy contact details and regional service corridors across Tamil Nadu for website demonstration purposes."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Structured Contact Information */}
          <div data-aos="fade-right" className="lg:col-span-6 space-y-6">
            <div className="engineering-dossier-sheet rounded-[8px] divide-y divide-[#E9EEF3] bg-white">
              <div className="p-6 flex items-start gap-4">
                <span className="w-10 h-10 rounded-[6px] bg-[#E8F0FC] text-[#2457F5] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#586779]">
                    Sample Consultancy Office
                  </span>
                  <h3 className="font-heading font-semibold text-[19px] text-[#10243A] mt-0.5">
                    {BRAND_CONFIG.contact.officeLocation}
                  </h3>
                  <p className="text-[14.5px] text-[#586779] mt-1">
                    {BRAND_CONFIG.contact.addressNote}
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[6px] bg-[#E8F0FC] text-[#2457F5] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#586779]">
                      Phone (Demo Placeholder)
                    </span>
                    <p className="font-mono-tech font-semibold text-[15px] text-[#10243A] mt-1">
                      {BRAND_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[6px] bg-[#E8F0FC] text-[#2457F5] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#586779]">
                      Email (Demo Placeholder)
                    </span>
                    <p className="font-semibold text-[14.5px] text-[#10243A] mt-1 break-all">
                      {BRAND_CONFIG.contact.emailDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 flex items-start gap-4">
                <span className="w-10 h-10 rounded-[6px] bg-[#E8F0FC] text-[#2457F5] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#586779]">
                    Business Hours (Sample)
                  </span>
                  <div className="mt-1.5 space-y-1 text-[15px] text-[#10243A]">
                    {BRAND_CONFIG.contact.hours.map((h) => (
                      <p key={h.days} className="m-0">
                        <span className="font-semibold">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#586779] block mb-3">
                  Social Placeholders (Inactive Demonstration Icons)
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {SOCIAL_PLACEHOLDERS.map(({ name, Icon }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] border border-[#D4DEE8] bg-[#F8FAFC] text-[13.5px] text-[#586779]"
                    >
                      <Icon className="w-4 h-4 text-[#2457F5]" aria-hidden="true" />
                      <span>{name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <DemoNotice
              text="All contact numbers, email addresses, office references and regional locations displayed on this page are illustrative demonstration placeholders."
            />
          </div>

          {/* Right Studio Photo + Illustrative Regional Coverage Graphic */}
          <div data-aos="fade-left" className="lg:col-span-6 space-y-6">
            <div className="engineering-dossier-sheet rounded-[8px] overflow-hidden">
              <div className="aspect-[16/10] bg-[#E9EEF3] overflow-hidden">
                <ImageWithFallback
                  src="/assets/images/contact/office-interior.jpg"
                  alt="Modern engineering consultancy studio architecture and workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#D4DEE8] flex items-center justify-between text-[11px] font-mono-tech text-[#586779]">
                <span>CONSULTANCY STUDIO // ILLUSTRATIVE PHOTO</span>
                <span>TAMIL NADU, INDIA</span>
              </div>
            </div>

            {/* Illustrative Regional Coverage Schematic */}
            <div className="rounded-[8px] bg-[#10243A] text-white p-6 border border-[#42C4E5]/25 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#42C4E5]">
                  SAMPLE REGIONAL COVERAGE // TAMIL NADU
                </span>
                <span className="font-mono-tech text-[10.5px] text-[#CAD8E6]">
                  ILLUSTRATIVE LOCATIONS
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {BRAND_CONFIG.serviceLocations.map((city, idx) => (
                  <div
                    key={city}
                    className="flex items-center gap-2 px-3 py-2 rounded-[6px] bg-[#091827]/75 border border-white/12 text-[13.5px]"
                  >
                    <span className="font-mono-tech text-[10px] text-[#42C4E5]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#E8F0FC] truncate">{city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
