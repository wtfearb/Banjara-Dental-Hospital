import { CheckCircle2, Star } from "lucide-react";
import { BUSINESS_INFO, REVIEW_THEMES } from "@/lib/business";

export function ProofSection() {
  return (
    <section
      id="patient-care"
      aria-labelledby="patient-care-heading"
      className="scroll-mt-20 border-y border-[#16293E] bg-[#0F1E2E] py-14 text-[#F8F6F1] sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E4BA7A]">
              Patient Experience &amp; Clinical Care
            </p>
            <h2
              id="patient-care-heading"
              className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl lg:text-4xl"
            >
              Calm, Gentle Dentistry Guided by {BUSINESS_INFO.leadDoctor}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Patients across Banjara Hills and Hyderabad consistently highlight
              unhurried consultations, clear scan-based explanations, and a
              supportive clinical environment.
            </p>

            <div className="mt-7 rounded-2xl border border-[#243B55] bg-[#16293E] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B07D3C]/40 bg-[#0F1E2E]">
                  <Star
                    className="h-5 w-5 fill-[#E4BA7A] text-[#E4BA7A]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#FFFFFF] tabular-nums">
                    {BUSINESS_INFO.rating.toFixed(1)}
                  </p>
                  <p className="text-xs font-medium text-[#E4BA7A] tabular-nums">
                    Across {BUSINESS_INFO.reviewCount} Verified Google Reviews
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-[#243B55] pt-4 text-xs leading-relaxed text-[#CBD5E1]">
                Verified Themes from{" "}
                <span className="font-semibold text-[#FFFFFF] tabular-nums">
                  {BUSINESS_INFO.reviewCount}
                </span>{" "}
                Google Reviews — summarized directly from patient feedback themes
                without altered quotes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {REVIEW_THEMES.map((theme) => (
              <div
                key={theme.id}
                className="rounded-xl border border-[#243B55] bg-[#16293E] p-5 transition-colors hover:border-[#B07D3C]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E4BA7A]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#FFFFFF]">
                      {theme.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {theme.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
