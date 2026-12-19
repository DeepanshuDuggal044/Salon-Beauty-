import { Check } from 'lucide-react';
import type { PackageItem } from '../data/studioConfig';

interface PackagesSectionProps {
  packages: PackageItem[];
  onBookPackage: (packageName: string) => void;
}

export function PackagesSection({ packages, onBookPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="scroll-mt-20 py-20 lg:py-28 bg-[#F6EAE7]/55 border-t border-[#E6DCD2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
            Pricing &amp; Packages
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-4">
            Curated Beauty Packages
          </h2>
          <p className="text-sm sm:text-base text-[#6B5D55] leading-relaxed">
            Thoughtfully combined rituals for effortless maintenance or milestone celebrations. All demo prices can be customised for your salon rate card.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {packages.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <article
                key={pkg.id}
                className={`flex flex-col p-7 sm:p-8 rounded-sm border transition-transform duration-200 hover:-translate-y-0.5 ${
                  isFeatured
                    ? 'bg-[#261E1B] text-[#FFFDF9] border-[#261E1B]'
                    : 'bg-[#FFFDF9] text-[#261E1B] border-[#E6DCD2]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-3">
                  <span
                    className={`uppercase tracking-[0.12em] font-medium ${
                      isFeatured ? 'text-[#D8B98B]' : 'text-[#8E6C3B]'
                    }`}
                  >
                    {pkg.subtitle}
                  </span>
                  <span
                    className={`tabular-nums ${
                      isFeatured ? 'text-[#F3ECE4]/75' : 'text-[#6B5D55]'
                    }`}
                  >
                    {pkg.duration}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-medium tracking-[0.02em] mb-4">
                  {pkg.name}
                </h3>

                <div className="flex items-baseline gap-2.5 pb-5 mb-5 border-b border-current/15">
                  <span className="font-serif text-4xl font-medium tabular-nums">
                    {pkg.samplePrice}
                  </span>
                  <span
                    className={`text-xs ${
                      isFeatured ? 'text-[#F3ECE4]/75' : 'text-[#6B5D55]'
                    }`}
                  >
                    Demo Price · Editable
                  </span>
                </div>

                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    isFeatured ? 'text-[#F3ECE4]/85' : 'text-[#6B5D55]'
                  }`}
                >
                  {pkg.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          isFeatured ? 'text-[#D8B98B]' : 'text-[#8E6C3B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onBookPackage(pkg.name)}
                  className={`w-full py-3.5 px-5 text-xs font-medium tracking-[0.08em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isFeatured
                      ? 'bg-[#C59F68] hover:bg-[#B08952] text-[#1D1613] focus-visible:outline-[#FFFDF9]'
                      : 'bg-[#261E1B] hover:bg-[#3A2E2A] text-[#FFFDF9] focus-visible:outline-[#B08952]'
                  }`}
                >
                  Book This Package
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
