import { Quote } from 'lucide-react';
import type { TestimonialItem } from '../data/studioConfig';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#F3ECE4]/65 border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              Demo Testimonials – Sample Content
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B]">
              Client Stories Placeholder
            </h2>
          </div>
          <p className="text-xs text-[#6B5D55] max-w-sm">
            Editable sample content shown for layout demonstration. Replace with verified client feedback once live.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between p-7 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm"
            >
              <div>
                <Quote className="w-5 h-5 text-[#B08952] mb-4" aria-hidden="true" />
                <p className="text-sm sm:text-base leading-relaxed text-[#261E1B]/90 italic mb-6">
                  {item.quote}
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E6DCD2]">
                <p className="font-serif text-lg font-medium text-[#261E1B]">
                  {item.clientLabel}
                </p>
                <p className="text-xs text-[#6B5D55] mt-0.5">{item.serviceLabel}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
