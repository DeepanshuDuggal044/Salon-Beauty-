import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  brandName: string;
  heading: string;
  subheading: string;
  heroImage: string;
  onBookClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({
  brandName,
  heading,
  subheading,
  heroImage,
  onBookClick,
  onExploreClick,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#261E1B]"
    >
      {/* Background Photography */}
      <SafeImage
        src={heroImage}
        alt="Lumière Beauty Studio luxury interior with arched champagne mirrors and marble stations"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
        fallbackLabel={brandName}
      />

      {/* Measured contrast scrim ensuring > 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1D1613]/85 via-[#1D1613]/62 to-[#1D1613]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1D1613]/45 to-transparent"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.16em] uppercase text-[#E6D4BC] mb-4">
            <span>{brandName}</span>
            <span aria-hidden="true">·</span>
            <span>Demo Project by DEEP WEB</span>
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[0.01em] text-[#FFFDF9] mb-6">
            {heading}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#F3ECE4]/95 max-w-xl mb-9">
            {subheading}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#C59F68] hover:bg-[#B08952] text-[#1D1613] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFDF9]"
            >
              <span>Book An Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase text-[#FFFDF9] border border-[#FFFDF9]/55 bg-[#1D1613]/45 hover:bg-[#1D1613]/65 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFDF9]"
            >
              Explore Our Services
            </button>
          </div>

          <div className="mt-12 pt-6 border-t border-[#FFFDF9]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#E6D4BC]">
            <span>Hair Artistry</span>
            <span aria-hidden="true">·</span>
            <span>Bridal &amp; Event Makeup</span>
            <span aria-hidden="true">·</span>
            <span>Holistic Skincare</span>
            <span aria-hidden="true">·</span>
            <span>Nail Care</span>
          </div>
        </div>
      </div>
    </section>
  );
}
