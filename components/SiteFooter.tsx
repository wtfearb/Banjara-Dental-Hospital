import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function SiteFooter() {
  const footerWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to request an appointment.`
  );

  return (
    <footer className="border-t border-[#16293E] bg-[#0F1E2E] pt-12 pb-24 text-[#CBD5E1] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-[#243B55] pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold text-[#FFFFFF]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-1 text-sm font-medium text-[#E4BA7A]">
              Led by {BUSINESS_INFO.leadDoctor}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CBD5E1] tabular-nums">
              {BUSINESS_INFO.address}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E4BA7A]">
              Direct Scheduling
            </p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FFFFFF] tabular-nums transition-colors hover:text-[#E4BA7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BA7A]"
              >
                <Phone className="h-4 w-4 text-[#E4BA7A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={footerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[#E4BA7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BA7A]"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#E4BA7A]"
                  aria-hidden="true"
                />
                <span>WhatsApp Appointment Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E4BA7A]">
              Directions
            </p>
            <a
              href={BUSINESS_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:text-[#E4BA7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BA7A]"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-[#E4BA7A]"
                aria-hidden="true"
              />
              <span>Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            {BUSINESS_INFO.name} · {BUSINESS_INFO.locality},{" "}
            {BUSINESS_INFO.city}
          </p>
          <p className="tabular-nums">
            Open 7 Days · {BUSINESS_INFO.rating.toFixed(1)} Google Rating (
            {BUSINESS_INFO.reviewCount} Reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
