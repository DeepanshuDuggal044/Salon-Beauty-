import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/studioConfig';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  services: ServiceItem[];
  onBookService: (serviceName: string) => void;
}

const CATEGORIES: Array<'All' | ServiceItem['category']> = [
  'All',
  'Hair',
  'Makeup',
  'Skin & Brows',
  'Nails',
];

export function ServicesSection({ services, onBookService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceItem['category']>('All');

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="scroll-mt-20 py-20 lg:py-28 bg-[#FFFDF9] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Category Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              Curated Treatments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-4">
              Our Beauty Services
            </h2>
            <p className="text-sm sm:text-base text-[#6B5D55] leading-relaxed">
              Explore our signature salon treatments. Sample prices shown below are fully editable for client customisation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter beauty services by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3ECE4] rounded-sm border border-[#E6DCD2]"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-[0.04em] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B08952] ${
                    isActive
                      ? 'bg-[#261E1B] text-[#FFFDF9]'
                      : 'text-[#6B5D55] hover:text-[#261E1B]'
                  }`}
                >
                  {category === 'All' ? 'All Services' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-[#FAF7F2] border border-[#E6DCD2] rounded-sm overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3ECE4]">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  objectPosition={service.objectPosition}
                  loading="lazy"
                  fallbackLabel={service.name}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                {/* Clean unboxed metadata row */}
                <div className="flex items-center justify-between gap-3 text-xs text-[#6B5D55] mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="uppercase tracking-[0.08em] text-[#8E6C3B] font-medium">
                      {service.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{service.duration}</span>
                  </div>
                  <span className="font-medium text-[#261E1B] tabular-nums">
                    From {service.samplePrice}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium text-[#261E1B] mb-2">
                  {service.name}
                </h3>

                <p className="text-sm leading-relaxed text-[#6B5D55] mb-6 flex-1">
                  {service.description}
                </p>

                <div className="pt-4 border-t border-[#E6DCD2] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#6B5D55]">Editable sample rate</span>
                  <button
                    type="button"
                    onClick={() => onBookService(service.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase text-[#FFFDF9] bg-[#261E1B] hover:bg-[#8E6C3B] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08952]"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
