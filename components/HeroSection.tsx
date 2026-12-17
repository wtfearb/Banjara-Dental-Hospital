import { ArrowUpRight, MapPin, Phone, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";
import { ConsultationWidget } from "@/components/ConsultationWidget";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2DFD7] bg-[#F8F6F1] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DFD7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0F1E2E] shadow-2xs">
            <span
              className="inline-block h-2 w-2 rounded-full bg-[#B07D3C]"
              aria-hidden="true"
            />
            <span>{BUSINESS_INFO.locality} · Open 7 Days</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#0F1E2E] sm:text-4xl lg:text-[2.85rem]"
          >
            Specialty Dental Care in Banjara Hills, Led by{" "}
            <span className="text-[#8A5E25]">{BUSINESS_INFO.leadDoctor}</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            At {BUSINESS_INFO.name}, every treatment—from scan-guided invisible
            aligners and smile laminates to dental implants, painless root
            canals, and urgent dental care—is delivered with calm clinical
            precision.
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
            Appointments are recommended via direct WhatsApp or phone, with
            flexible payment plans, extended weekday evenings, and early{" "}
            <span className="font-semibold text-[#0F1E2E] tabular-nums">
              8:00 AM
            </span>{" "}
            Friday–Saturday openings.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#0F1E2E] px-5 py-3 text-sm font-semibold text-[#F8F6F1] tabular-nums transition-colors hover:bg-[#16293E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
            >
              <Phone className="h-4 w-4 text-[#E4BA7A]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#0F1E2E] transition-colors hover:border-[#B07D3C] hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
            >
              <MapPin className="h-4 w-4 text-[#8A5E25]" aria-hidden="true" />
              <span>Get Directions</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#475569]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E2DFD7] pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFECE4] text-[#8A5E25]">
                <Star
                  className="h-4 w-4 fill-[#B07D3C] text-[#B07D3C]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F1E2E] tabular-nums">
                  {BUSINESS_INFO.rating.toFixed(1)} Google Rating ·{" "}
                  {BUSINESS_INFO.reviewCount} Reviews
                </p>
                <p className="mt-0.5 text-xs text-[#475569]">
                  Recognized for gentle care &amp; scan-based explanations
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[#E2DFD7] bg-[#FFFFFF] p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFECE4] text-[#8A5E25]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F1E2E] tabular-nums">
                  {BUSINESS_INFO.streetAddress}
                </p>
                <p className="mt-0.5 text-xs text-[#475569] tabular-nums">
                  {BUSINESS_INFO.city}, {BUSINESS_INFO.state}{" "}
                  {BUSINESS_INFO.postalCode}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ConsultationWidget />
        </div>
      </div>
    </section>
  );
}
