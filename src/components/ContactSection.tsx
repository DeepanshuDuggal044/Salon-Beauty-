import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ContactInfo } from '../data/studioConfig';

interface ContactSectionProps {
  contact: ContactInfo;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const cleanWhatsapp = contact.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
                Visit Or Reach Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-4">
                Studio Contact &amp; Hours
              </h2>
              <p className="text-sm sm:text-base text-[#6B5D55] leading-relaxed mb-8">
                All studio contact details, WhatsApp links, and map coordinates below are editable placeholders ready for client launch.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm">
                  <div className="flex items-center gap-2.5 text-[#8E6C3B] mb-2">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-[0.1em]">
                      Salon Address
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#261E1B]">{contact.addressLine1}</p>
                  <p className="text-sm text-[#6B5D55] mt-0.5">{contact.addressLine2}</p>
                </div>

                <div className="p-5 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm">
                  <div className="flex items-center gap-2.5 text-[#8E6C3B] mb-2">
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-[0.1em]">
                      Phone &amp; WhatsApp
                    </span>
                  </div>
                  <a
                    href={contact.phoneHref}
                    className="block text-sm font-medium text-[#261E1B] hover:text-[#8E6C3B] transition-colors tabular-nums"
                  >
                    {contact.phoneDisplay}
                  </a>
                  <p className="text-sm text-[#6B5D55] mt-0.5 tabular-nums">
                    WhatsApp: +{cleanWhatsapp}
                  </p>
                </div>

                <div className="p-5 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm">
                  <div className="flex items-center gap-2.5 text-[#8E6C3B] mb-2">
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-[0.1em]">
                      Email Address
                    </span>
                  </div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm font-medium text-[#261E1B] hover:text-[#8E6C3B] transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </div>

                <div className="p-5 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm">
                  <div className="flex items-center gap-2.5 text-[#8E6C3B] mb-2">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-[0.1em]">
                      Business Hours
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#261E1B] tabular-nums">
                    {contact.hoursWeekday}
                  </p>
                  <p className="text-sm text-[#6B5D55] mt-0.5 tabular-nums">
                    {contact.hoursWeekend}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.08em] uppercase bg-[#261E1B] hover:bg-[#8E6C3B] text-[#FFFDF9] rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={contact.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.08em] uppercase text-[#261E1B] border border-[#261E1B] hover:bg-[#F3ECE4] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Architectural Google Maps Location Placeholder Card */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] flex flex-col justify-between p-8 bg-[#F3ECE4] border border-[#E6DCD2] rounded-sm">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8E6C3B] mb-2">
                  Google Maps Location Placeholder
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#261E1B] mb-3">
                  Find Lumière Beauty Studio
                </h3>
                <p className="text-sm text-[#6B5D55] leading-relaxed">
                  Replace this map panel with an embedded Google Maps link or salon street pin when deploying for your client’s storefront.
                </p>
              </div>

              {/* Minimalist Vector Street Grid Illustration */}
              <div className="my-6 p-6 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full bg-[#F6EAE7] border border-[#E6DCD2] flex items-center justify-center text-[#8E6C3B] mb-3">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-serif text-lg font-medium text-[#261E1B]">
                  {contact.addressLine1}
                </p>
                <p className="text-xs text-[#6B5D55] mt-1">{contact.addressLine2}</p>
              </div>

              <a
                href={contact.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-xs font-medium tracking-[0.08em] uppercase text-[#261E1B] bg-[#FFFDF9] hover:bg-[#FAF7F2] border border-[#D9CDC1] rounded-sm transition-colors"
              >
                <span>Get Directions via Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
