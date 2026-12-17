import {
  Accessibility,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CLINIC_AMENITIES,
  OPERATING_HOURS,
  PAYMENT_OPTIONS,
  buildWhatsAppUrl,
} from "@/lib/business";

export function LocationHoursSection() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to book an appointment.`
  );

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="scroll-mt-20 bg-[#F8F6F1] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A5E25]">
            Visit &amp; Scheduling
          </p>
          <h2
            id="location-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0F1E2E] sm:text-3xl lg:text-4xl"
          >
            Hours, Exact Location &amp; Clinic Accessibility
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Open 7 days a week in Mithila Nagar, Banjara Hills—including early{" "}
            <span className="font-semibold text-[#0F1E2E] tabular-nums">
              8:00 AM
            </span>{" "}
            Friday–Saturday openings and Monday hours until{" "}
            <span className="font-semibold text-[#0F1E2E] tabular-nums">
              9:30 PM
            </span>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[#EFECE4] pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="h-5 w-5 text-[#8A5E25]"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-xl font-semibold text-[#0F1E2E]">
                    Operating Hours (Open 7 Days)
                  </h3>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-[#EFECE4]">
                {OPERATING_HOURS.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <dt className="flex items-center gap-2 font-semibold text-[#0F1E2E]">
                      <span>{entry.day}</span>
                      {entry.highlight && (
                        <span className="rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5E25]">
                          {entry.highlight}
                        </span>
                      )}
                    </dt>
                    <dd className="font-medium text-[#1E293B] tabular-nums">
                      {entry.displayHours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#E2DFD7] bg-[#F8F6F1] p-4">
                <CalendarCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5E25]"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#1E293B]">
                  <span className="font-semibold text-[#0F1E2E]">
                    Appointments Recommended:
                  </span>{" "}
                  Reach us directly by phone or WhatsApp to reserve your
                  preferred time slot.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#E2DFD7] bg-[#F8F6F1] px-4 py-3 text-sm font-semibold text-[#0F1E2E] tabular-nums transition-colors hover:border-[#B07D3C] hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
              >
                <Phone className="h-4 w-4 text-[#8A5E25]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0F1E2E] px-4 py-3 text-sm font-semibold text-[#F8F6F1] transition-colors hover:bg-[#16293E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#E4BA7A]"
                  aria-hidden="true"
                />
                <span>Book via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5E25]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F1E2E]">
                    Exact Clinic Address
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-[#1E293B] tabular-nums">
                    <span className="block font-semibold text-[#0F1E2E]">
                      {BUSINESS_INFO.name}
                    </span>
                    <span className="block">{BUSINESS_INFO.streetAddress}</span>
                    <span className="block">
                      {BUSINESS_INFO.city}, {BUSINESS_INFO.state}{" "}
                      {BUSINESS_INFO.postalCode}
                    </span>
                    <span className="block">{BUSINESS_INFO.countryName}</span>
                  </address>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#0F1E2E] bg-[#0F1E2E] px-5 py-3 text-sm font-semibold text-[#F8F6F1] transition-colors hover:bg-[#16293E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#E4BA7A]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <CreditCard
                  className="h-5 w-5 text-[#8A5E25]"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-lg font-semibold text-[#0F1E2E]">
                  Payments Accepted
                </h3>
              </div>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {PAYMENT_OPTIONS.map((option) => (
                  <li
                    key={option}
                    className="rounded-lg border border-[#E2DFD7] bg-[#F8F6F1] px-3 py-1.5 text-xs font-semibold text-[#0F1E2E]"
                  >
                    {option}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#EFECE4] pt-5">
                <div className="flex items-center gap-2.5">
                  <Accessibility
                    className="h-5 w-5 text-[#8A5E25]"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-lg font-semibold text-[#0F1E2E]">
                    Accessibility &amp; Clinic Amenities
                  </h3>
                </div>
                <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CLINIC_AMENITIES.map((amenity) => (
                    <li
                      key={amenity.id}
                      className="flex items-start gap-2 text-xs font-medium leading-snug text-[#1E293B]"
                    >
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E25]"
                        aria-hidden="true"
                      />
                      <span>{amenity.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
