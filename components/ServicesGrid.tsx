import {
  ArrowUpRight,
  Clock,
  HeartHandshake,
  Layers,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {
  DENTAL_SERVICES,
  type ServiceId,
  buildWhatsAppUrl,
} from "@/lib/business";

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  "aligners-braces": ScanLine,
  "cosmetic-laminates": Sparkles,
  "root-canal-restorative": ShieldCheck,
  "implants-rehabilitation": Layers,
  "pediatric-care": HeartHandshake,
  "emergency-dental": Clock,
};

export function ServicesGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#F8F6F1] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A5E25]">
            Clinical Specialties
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0F1E2E] sm:text-3xl lg:text-4xl"
          >
            Comprehensive Dental Treatments Under One Roof
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Every care plan is explained clearly before treatment—combining
            scan-guided diagnostics, restorative precision, and family-centered
            comfort.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DENTAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const serviceWhatsAppUrl = buildWhatsAppUrl(
              `Hello Banjara Dental Hospital, I would like to inquire about ${service.whatsappLabel}.`
            );

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B07D3C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F8F6F1] text-[#0F1E2E] transition-colors group-hover:border-[#B07D3C] group-hover:bg-[#EFECE4]">
                      <Icon
                        className="h-5 w-5 text-[#8A5E25]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-serif text-sm font-semibold text-[#8A5E25] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#8A5E25]">
                    {service.focusTag}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#0F1E2E]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.shortSummary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EFECE4] pt-4">
                  <a
                    href={serviceWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#E2DFD7] bg-[#F8F6F1] px-4 py-2.5 text-sm font-semibold text-[#0F1E2E] transition-colors hover:border-[#0F1E2E] hover:bg-[#0F1E2E] hover:text-[#F8F6F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle
                        className="h-4 w-4 text-[#8A5E25] group-hover:text-current"
                        aria-hidden="true"
                      />
                      <span>Book on WhatsApp</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
