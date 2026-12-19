import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  heading: string;
  description: string;
  secondaryNote: string;
  aboutImage: string;
  onBookClick: () => void;
}

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Personalised Consultations',
    text: 'Every appointment begins with a thoughtful look-and-texture consultation.',
  },
  {
    number: '02',
    title: 'Calm Sanctuary Atmosphere',
    text: 'Warm natural light, serene acoustics, and unhurried one-on-one attention.',
  },
  {
    number: '03',
    title: 'Curated Salon Formulations',
    text: 'Gentle botanical skincare and salon-grade hair and nail finishes.',
  },
];

export function AboutSection({
  heading,
  description,
  secondaryNote,
  aboutImage,
  onBookClick,
}: AboutSectionProps) {
  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Salon Interior Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[500px] overflow-hidden rounded-t-[140px] rounded-b-sm border border-[#E6DCD2] bg-[#F3ECE4]">
              <SafeImage
                src={aboutImage}
                alt="Private treatment lounge at Lumière Beauty Studio with travertine vanity and warm linen drapes"
                loading="lazy"
                className="w-full h-full object-cover lg:h-full transition-transform duration-300 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Editorial Copy & Studio Philosophy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              About Our Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-6">
              {heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#261E1B]/90 mb-4">
              {description}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#6B5D55] mb-8">
              {secondaryNote}
            </p>

            <div className="border-t border-[#E6DCD2] divide-y divide-[#E6DCD2] mb-8">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-4 flex items-start gap-5">
                  <span className="font-serif text-lg text-[#8E6C3B] tabular-nums shrink-0 pt-0.5">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#261E1B] mb-0.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#6B5D55]">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-medium tracking-[0.08em] uppercase text-[#261E1B] border border-[#261E1B] hover:bg-[#261E1B] hover:text-[#FFFDF9] rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08952]"
              >
                Plan Your Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
