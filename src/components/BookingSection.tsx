import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CalendarCheck, MessageCircle } from 'lucide-react';
import type { ContactInfo, PackageItem, ServiceItem } from '../data/studioConfig';

interface BookingSectionProps {
  services: ServiceItem[];
  packages: PackageItem[];
  preselectedService: string;
  contact: ContactInfo;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

const TIME_SLOTS = [
  '09:30 AM',
  '11:00 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export function BookingSection({
  services,
  packages,
  preselectedService,
  contact,
}: BookingSectionProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || '',
    date: '',
    time: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedEnquiry(null);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please provide a valid phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.service) {
      nextErrors.service = 'Please select a service or beauty package.';
    }

    if (!form.date) {
      nextErrors.date = 'Please choose a preferred appointment date.';
    } else if (form.date < todayIso) {
      nextErrors.date = 'Preferred date cannot be in the past.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedEnquiry({ ...form });
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setForm({
      fullName: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      message: '',
    });
    setErrors({});
  };

  const buildWhatsappEnquiryHref = (enquiry: BookingFormState) => {
    const text = `Hello Lumière Beauty Studio, I would like to request an appointment:%0A• Name: ${encodeURIComponent(
      enquiry.fullName
    )}%0A• Phone: ${encodeURIComponent(enquiry.phone)}%0A• Service: ${encodeURIComponent(
      enquiry.service
    )}%0A• Preferred Date: ${encodeURIComponent(enquiry.date)}%0A• Preferred Time: ${encodeURIComponent(
      enquiry.time
    )}${enquiry.message ? `%0A• Notes: ${encodeURIComponent(enquiry.message)}` : ''}`;
    return `https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}?text=${text}`;
  };

  const inputClass = (hasError?: string) =>
    `w-full px-4 py-3 text-sm bg-[#FFFDF9] text-[#261E1B] border rounded-sm transition-colors focus:outline-none focus:ring-1 ${
      hasError
        ? 'border-[#A63A3A] focus:border-[#A63A3A] focus:ring-[#A63A3A]'
        : 'border-[#D9CDC1] focus:border-[#8E6C3B] focus:ring-[#8E6C3B]'
    }`;

  return (
    <section id="booking" className="scroll-mt-20 py-20 lg:py-28 bg-[#FFFDF9] border-t border-[#E6DCD2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E6C3B] mb-3">
              Appointment Enquiry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#261E1B] mb-5">
              BOOK YOUR BEAUTY EXPERIENCE
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#6B5D55] mb-8">
              Select your preferred treatment, date, and time window. Our studio coordinator responds to enquiries during business hours to finalise availability.
            </p>

            <div className="p-6 bg-[#FAF7F2] border border-[#E6DCD2] rounded-sm space-y-4">
              <h3 className="font-serif text-xl font-medium text-[#261E1B]">
                Booking Notes
              </h3>
              <ul className="space-y-2.5 text-sm text-[#6B5D55]">
                <li>· Bridal consultations are recommended 4–6 weeks ahead.</li>
                <li>· Please note any skin sensitivities in the message box.</li>
                <li>
                  · Form is structured for future backend / CRM integration (demo mode).
                </li>
              </ul>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 bg-[#FAF7F2] border border-[#E6DCD2] rounded-sm">
              {submittedEnquiry ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EFE7DB] text-[#8E6C3B] flex items-center justify-center shrink-0">
                      <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#261E1B]">
                        Appointment Enquiry Received
                      </h3>
                      <p className="text-sm text-[#6B5D55] mt-1">
                        Thank you, {submittedEnquiry.fullName}. Your enquiry details have been validated and prepared below.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#FFFDF9] border border-[#E6DCD2] rounded-sm text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.08em] text-[#6B5D55]">Service</dt>
                      <dd className="font-medium text-[#261E1B] mt-0.5">{submittedEnquiry.service}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.08em] text-[#6B5D55]">Date &amp; Time</dt>
                      <dd className="font-medium text-[#261E1B] mt-0.5 tabular-nums">
                        {submittedEnquiry.date} · {submittedEnquiry.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.08em] text-[#6B5D55]">Phone</dt>
                      <dd className="font-medium text-[#261E1B] mt-0.5 tabular-nums">{submittedEnquiry.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-[0.08em] text-[#6B5D55]">Email</dt>
                      <dd className="font-medium text-[#261E1B] mt-0.5 break-all">{submittedEnquiry.email}</dd>
                    </div>
                  </dl>

                  <p className="text-xs leading-relaxed text-[#6B5D55] bg-[#F3ECE4] p-4 rounded-sm border border-[#E6DCD2]">
                    Demo Notice: No live booking backend is connected in this portfolio preview, so your slot is not yet reserved on a live salon calendar. Connect a backend API or forward this enquiry directly via WhatsApp.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappEnquiryHref(submittedEnquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase bg-[#261E1B] hover:bg-[#3A2E2A] text-[#FFFDF9] rounded-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 text-xs font-medium tracking-[0.06em] uppercase border border-[#261E1B] text-[#261E1B] hover:bg-[#F3ECE4] rounded-sm transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({ ...form, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="e.g. Sophia Laurent"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-name' : undefined}
                        className={inputClass(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="e.g. +1 555 019 2834"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={inputClass(errors.phone)}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={inputClass(errors.email)}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-service" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Select Service *
                      </label>
                      <select
                        id="booking-service"
                        value={form.service}
                        onChange={(e) => {
                          setForm({ ...form, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: undefined });
                        }}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'err-service' : undefined}
                        className={inputClass(errors.service)}
                      >
                        <option value="">Choose a treatment or package</option>
                        <optgroup label="Beauty Services">
                          {services.map((service) => (
                            <option key={service.id} value={service.name}>
                              {service.name} ({service.samplePrice})
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Beauty Packages">
                          {packages.map((pkg) => (
                            <option key={pkg.id} value={pkg.name}>
                              {pkg.name} ({pkg.samplePrice})
                            </option>
                          ))}
                        </optgroup>
                        <option value="General Beauty Consultation">General Beauty Consultation</option>
                      </select>
                      {errors.service && (
                        <p id="err-service" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={form.date}
                        onChange={(e) => {
                          setForm({ ...form, date: e.target.value });
                          if (errors.date) setErrors({ ...errors, date: undefined });
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'err-date' : undefined}
                        className={`${inputClass(errors.date)} tabular-nums`}
                      />
                      {errors.date && (
                        <p id="err-date" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                        Preferred Time *
                      </label>
                      <select
                        id="booking-time"
                        value={form.time}
                        onChange={(e) => {
                          setForm({ ...form, time: e.target.value });
                          if (errors.time) setErrors({ ...errors, time: undefined });
                        }}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'err-time' : undefined}
                        className={`${inputClass(errors.time)} tabular-nums`}
                      >
                        <option value="">Choose a time window</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="err-time" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A3A]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.time}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-message" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#261E1B] mb-2">
                      Additional Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share styling preferences, event date, or skin notes (optional)"
                      className={inputClass()}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 text-xs sm:text-sm font-medium tracking-[0.1em] uppercase text-[#FFFDF9] bg-[#261E1B] hover:bg-[#8E6C3B] rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08952]"
                  >
                    Request Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
