"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle, Sparkles } from "lucide-react";
import {
  DENTAL_SERVICES,
  TIME_WINDOWS,
  type ServiceId,
  type TimeWindow,
  buildConsultationWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/business";

export function ConsultationWidget() {
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId>(
    DENTAL_SERVICES[0].id
  );
  const [selectedTimeWindow, setSelectedTimeWindow] = useState<TimeWindow>(
    TIME_WINDOWS[0]
  );
  const [patientName, setPatientName] = useState("");
  const [note, setNote] = useState("");

  const selectedService =
    DENTAL_SERVICES.find((service) => service.id === selectedServiceId) ??
    DENTAL_SERVICES[0];

  const whatsappUrl = buildWhatsAppUrl(
    buildConsultationWhatsAppMessage({
      serviceTitle: selectedService.whatsappLabel,
      timeWindow: selectedTimeWindow,
      patientName,
      note,
    })
  );

  return (
    <aside
      aria-label="WhatsApp consultation request"
      className="relative overflow-hidden rounded-2xl border border-[#16293E] border-t-4 border-t-[#B07D3C] bg-[#0F1E2E] p-5 text-[#F8F6F1] shadow-xl sm:p-7"
    >
      <div className="mb-5 border-b border-[#243B55] pb-4">
        <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E4BA7A]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Appointments Recommended</span>
        </div>
        <h2 className="font-serif text-xl font-semibold tracking-tight text-[#FFFFFF] sm:text-2xl">
          Request a WhatsApp Consultation
        </h2>
        <p className="mt-1 text-sm text-[#CBD5E1]">
          Direct scheduling with Banjara Dental Hospital
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="treatment-select"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E4BA7A]"
          >
            Select Treatment Focus
          </label>
          <div className="relative">
            <select
              id="treatment-select"
              value={selectedServiceId}
              onChange={(event) =>
                setSelectedServiceId(event.target.value as ServiceId)
              }
              className="min-h-[48px] w-full appearance-none rounded-lg border border-[#2C4461] bg-[#16293E] py-2.5 pr-10 pl-3.5 text-sm font-medium text-[#FFFFFF] transition-colors focus:border-[#E4BA7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BA7A]"
            >
              {DENTAL_SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#E4BA7A]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-1.5 text-xs text-[#CBD5E1]">
            Focus:{" "}
            <span className="font-medium text-[#E4BA7A]">
              {selectedService.focusTag}
            </span>
          </p>
        </div>

        <fieldset>
          <legend className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E4BA7A]">
            Preferred Day / Time Window
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TIME_WINDOWS.map((windowOption) => {
              const isSelected = selectedTimeWindow === windowOption;
              const isEarlyWeekend = windowOption.startsWith("Early 8:00 AM");
              return (
                <button
                  key={windowOption}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTimeWindow(windowOption)}
                  className={`flex min-h-[44px] flex-col items-start justify-center rounded-lg border px-3 py-2 text-left text-xs font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BA7A] ${
                    isSelected
                      ? "border-[#E4BA7A] bg-[#E4BA7A]/15 text-[#FFFFFF]"
                      : "border-[#2C4461] bg-[#16293E] text-[#CBD5E1] hover:border-[#B07D3C] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span className="leading-snug">{windowOption}</span>
                  {isEarlyWeekend && (
                    <span className="mt-0.5 text-[11px] font-semibold text-[#E4BA7A]">
                      Early Weekend Opening
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="patient-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
          >
            Patient Name (Optional)
          </label>
          <input
            id="patient-name"
            type="text"
            value={patientName}
            onChange={(event) => setPatientName(event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className="min-h-[44px] w-full rounded-lg border border-[#2C4461] bg-[#16293E] px-3.5 py-2 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8] transition-colors focus:border-[#E4BA7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BA7A]"
          />
        </div>

        <div>
          <label
            htmlFor="consultation-note"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1]"
          >
            Brief Note or Question (Optional)
          </label>
          <textarea
            id="consultation-note"
            rows={2}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="e.g., Aligner scan inquiry or toothache"
            className="w-full resize-none rounded-lg border border-[#2C4461] bg-[#16293E] px-3.5 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#94A3B8] transition-colors focus:border-[#E4BA7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4BA7A]"
          />
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#E4BA7A] px-5 py-3 text-sm font-bold text-[#0F1E2E] shadow-sm transition-colors hover:bg-[#EBC993] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
