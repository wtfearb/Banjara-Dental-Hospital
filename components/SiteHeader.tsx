import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/business";

export function SiteHeader() {
  const headerWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to schedule an appointment.`
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2DFD7] bg-[#F8F6F1]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="group flex min-h-[44px] items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] text-[#0F1E2E] shadow-xs transition-colors group-hover:border-[#B07D3C]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path
                d="M12 3.5c-2.9 0-5.2 2.1-5.2 5.2 0 2.1.7 3.7 1.3 5.5.5 1.7.9 3.6 1.5 5.1.3.7 1.1.8 1.5.1.5-.9.7-2.2.9-3.1.2-.8.6-.8.8 0 .2.9.4 2.2.9 3.1.4.7 1.2.6 1.5-.1.6-1.5 1-3.4 1.5-5.1.6-1.8 1.3-3.4 1.3-5.5 0-3.1-2.3-5.2-5.2-5.2Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.2 8.2c.8-.7 1.8-1 2.8-1s2 .3 2.8 1"
                stroke="#B07D3C"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-base font-semibold leading-tight tracking-tight text-[#0F1E2E] sm:text-lg">
              {BUSINESS_INFO.name}
            </span>
            <span className="text-xs font-medium text-[#475569]">
              {BUSINESS_INFO.locality}, {BUSINESS_INFO.city}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <a
            href="#services"
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#EFECE4] hover:text-[#0F1E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
          >
            Services
          </a>
          <a
            href="#patient-care"
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#EFECE4] hover:text-[#0F1E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
          >
            Patient Care
          </a>
          <a
            href="#location"
            className="inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#EFECE4] hover:text-[#0F1E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E]"
          >
            Hours &amp; Location
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={BUSINESS_INFO.telHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2DFD7] bg-[#FFFFFF] px-3 py-2 text-sm font-semibold text-[#0F1E2E] tabular-nums transition-colors hover:border-[#B07D3C] hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E] sm:px-3.5"
            aria-label={`Call ${BUSINESS_INFO.name} at ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone className="h-4 w-4 text-[#8A5E25]" aria-hidden="true" />
            <span className="hidden sm:inline">{BUSINESS_INFO.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F1E2E] px-3.5 py-2 text-sm font-semibold text-[#F8F6F1] transition-colors hover:bg-[#16293E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1E2E] sm:px-4"
          >
            <MessageCircle
              className="h-4 w-4 text-[#E4BA7A]"
              aria-hidden="true"
            />
            <span className="hidden xs:inline sm:inline">Book WhatsApp</span>
            <span className="xs:hidden sm:hidden">Book</span>
          </a>
        </div>
      </div>
    </header>
  );
}
