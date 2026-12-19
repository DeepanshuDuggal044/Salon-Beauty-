import { SlidersHorizontal } from 'lucide-react';
import type { ContactInfo, ServiceItem } from '../data/studioConfig';

interface FooterProps {
  brandName: string;
  services: ServiceItem[];
  contact: ContactInfo;
  onSelectService: (serviceName: string) => void;
  onOpenCustomizer: () => void;
}

export function Footer({
  brandName,
  services,
  contact,
  onSelectService,
  onOpenCustomizer,
}: FooterProps) {
  return (
    <footer className="bg-[#261E1B] text-[#F3ECE4] border-t border-[#3A2E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#hero"
              className="inline-block font-serif text-2xl font-medium tracking-[0.08em] text-[#FFFDF9]"
            >
              {brandName}
            </a>
            <p className="text-sm leading-relaxed text-[#D8CFC6] max-w-sm">
              A refined beauty studio experience uniting bespoke hair artistry, bridal makeup, holistic facials, and meticulous nail care.
            </p>
            <div className="flex items-center gap-5 pt-2 text-xs font-medium tracking-[0.1em] uppercase">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6D4BC] hover:text-[#FFFDF9] transition-colors"
              >
                Instagram
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6D4BC] hover:text-[#FFFDF9] transition-colors"
              >
                Facebook
              </a>
              <a
                href={contact.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6D4BC] hover:text-[#FFFDF9] transition-colors"
              >
                Pinterest
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#C59F68] mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8CFC6]">
              <li>
                <a href="#about" className="hover:text-[#FFFDF9] transition-colors">
                  About Studio
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFFDF9] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#FFFDF9] transition-colors">
                  Beauty Packages
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[#FFFDF9] transition-colors">
                  Our Professionals
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FFFDF9] transition-colors">
                  Beauty Gallery
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#FFFDF9] transition-colors">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#C59F68] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-[#D8CFC6]">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left hover:text-[#FFFDF9] transition-colors cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3 text-sm text-[#D8CFC6]">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#C59F68] mb-4">
              Contact Details
            </h3>
            <p>{contact.addressLine1}</p>
            <p>{contact.addressLine2}</p>
            <p className="tabular-nums">
              <a href={contact.phoneHref} className="hover:text-[#FFFDF9] transition-colors">
                {contact.phoneDisplay}
              </a>
            </p>
            <p className="break-all">
              <a href={`mailto:${contact.email}`} className="hover:text-[#FFFDF9] transition-colors">
                {contact.email}
              </a>
            </p>
            <p className="text-xs text-[#B8AEA4] pt-1 tabular-nums">{contact.hoursWeekday}</p>
          </div>
        </div>

        {/* Credits & Demo Customizer Trigger */}
        <div className="mt-14 pt-8 border-t border-[#3A2E2A] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#B8AEA4]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Website Designed by DEEP WEB</span>
            <span aria-hidden="true">·</span>
            <span>Demo Project by DEEP WEB</span>
          </div>

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#E6D4BC] border border-[#4A3B36] hover:border-[#C59F68] hover:text-[#FFFDF9] rounded-sm transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customise Demo &amp; Upload Photos</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
