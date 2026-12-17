import { CalendarClock, CreditCard, Star, Stethoscope } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business";

export function TrustStrip() {
  return (
    <section
      aria-label="Hospital highlights"
      className="border-b border-[#E2DFD7] bg-[#FFFFFF]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#E2DFD7] px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x">
        <div className="flex items-start gap-3.5 py-5 sm:pr-5 lg:py-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F8F6F1]">
            <Star
              className="h-5 w-5 fill-[#B07D3C] text-[#B07D3C]"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F1E2E] tabular-nums">
              {BUSINESS_INFO.rating.toFixed(1)} Rating
            </p>
            <p className="mt-0.5 text-xs text-[#475569] tabular-nums">
              {BUSINESS_INFO.reviewCount} Verified Google Reviews
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-5 sm:pl-5 lg:px-6 lg:py-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F8F6F1]">
            <Stethoscope
              className="h-5 w-5 text-[#8A5E25]"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F1E2E]">
              Led by {BUSINESS_INFO.leadDoctor}
            </p>
            <p className="mt-0.5 text-xs text-[#475569]">
              Scan-Guided &amp; Gentle Clinical Care
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-5 sm:border-t sm:border-[#E2DFD7] sm:pr-5 lg:border-t-0 lg:px-6 lg:py-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F8F6F1]">
            <CreditCard
              className="h-5 w-5 text-[#8A5E25]"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F1E2E]">
              Flexible Payment Plans
            </p>
            <p className="mt-0.5 text-xs text-[#475569]">
              Cards, Google Pay &amp; NFC Accepted
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-5 sm:border-t sm:border-[#E2DFD7] sm:pl-5 lg:border-t-0 lg:pl-6 lg:py-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#F8F6F1]">
            <CalendarClock
              className="h-5 w-5 text-[#8A5E25]"
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0F1E2E] tabular-nums">
              Open 7 Days a Week
            </p>
            <p className="mt-0.5 text-xs text-[#475569] tabular-nums">
              Early 8:00 AM Fri–Sat · Until 9:30 PM Mon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
