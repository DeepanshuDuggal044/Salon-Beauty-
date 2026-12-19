import {
  Award,
  Flower2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: Award,
    title: 'Experienced Beauty Professionals',
    description:
      'Skilled stylists, bridal makeup artists, and skin therapists trained in contemporary and classic techniques.',
  },
  {
    icon: Flower2,
    title: 'Premium Beauty Products',
    description:
      'Thoughtfully selected botanical skincare and salon-grade hair and nail formulas gentle on skin and hair.',
  },
  {
    icon: UserCheck,
    title: 'Personalised Services',
    description:
      'Every treatment is adapted to your hair texture, skin condition, schedule, and personal style goals.',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    description:
      'Hospital-grade tool sanitisation, single-use consumables where appropriate, and spotless treatment rooms.',
  },
  {
    icon: Sparkles,
    title: 'Comfortable Experience',
    description:
      'Calm lighting, cushioned seating, herbal refreshments, and an unhurried studio atmosphere.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Service',
    description:
      'Transparent pricing, honest beauty guidance, and attentive follow-up from booking to aftercare.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFDF9] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
            The Lumière Standard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B]">
            Why Choose Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex items-start gap-4 pt-6 border-t border-[#E6DCD2]"
              >
                <div className="w-11 h-11 rounded-full bg-[#F6EAE7] border border-[#E6DCD2] flex items-center justify-center shrink-0 text-[#8E6C3B]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#261E1B] mb-1.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B5D55]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
