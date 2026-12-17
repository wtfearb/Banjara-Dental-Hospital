import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function MobileStickyBar() {
  const stickyWhatsAppUrl = buildWhatsAppUrl(
    "Hello Banjara Dental Hospital, I would like to book a dental appointment."
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E2DFD7] bg-[#FFFFFF]/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-4px_20px_rgba(15,30,46,0.08)] md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS_INFO.telHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#E2DFD7] bg-[#F8F6F1] px-4 py-2.5 text-sm font-semibold text-[#0F1E2E] transition-colors active:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
        >
          <Phone className="h-4 w-4 text-[#8A5E25]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={stickyWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0F1E2E] px-4 py-2.5 text-sm font-semibold text-[#F8F6F1] transition-colors active:bg-[#16293E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
        >
          <MessageCircle
            className="h-4 w-4 text-[#E4BA7A]"
            aria-hidden="true"
          />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
