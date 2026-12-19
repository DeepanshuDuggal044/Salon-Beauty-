import type { StaffProfile } from '../data/studioConfig';
import { SafeImage } from './SafeImage';

interface StaffSectionProps {
  staff: StaffProfile[];
}

export function StaffSection({ staff }: StaffSectionProps) {
  return (
    <section id="team" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              Our Team
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-3">
              Our Expert Professionals
            </h2>
            <p className="text-sm sm:text-base text-[#6B5D55] leading-relaxed">
              Dedicated artists and specialists committed to thoughtful, unhurried beauty care.
            </p>
          </div>
          <p className="text-xs text-[#6B5D55] border-b border-[#E6DCD2] pb-1.5 self-start md:self-auto">
            For Example · Sample Staff Profiles (Replace with actual team details)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {staff.map((member) => {
            const photoSrc = member.customPhotoUrl || member.examplePhotoUrl;
            return (
              <article
                key={member.id}
                className="group flex flex-col bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                {/* Staff Portrait Frame */}
                <div
                  className="aspect-[4/5] relative overflow-hidden border-b border-[#E6DCD2]"
                  style={{ backgroundColor: member.portraitTone }}
                >
                  {photoSrc ? (
                    <SafeImage
                      src={photoSrc}
                      alt={`${member.name} — ${member.specialisation}`}
                      objectPosition={member.customPhotoUrl ? 'center center' : member.objectPosition}
                      loading="lazy"
                      fallbackLabel={member.initials}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
                      <span className="font-serif text-2xl tracking-[0.14em] text-[#261E1B]">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#8E6C3B] font-medium mb-1">
                    {member.role}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-[#261E1B] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#261E1B]/85 mb-3">
                    {member.specialisation}
                  </p>
                  <p className="text-sm leading-relaxed text-[#6B5D55]">
                    {member.intro}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
