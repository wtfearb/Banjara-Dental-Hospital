import { BUSINESS_INFO } from "@/lib/business";

export function TopPreviewBanner() {
  return (
    <div className="w-full border-b border-[#16293E] bg-[#0F1E2E] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#F8F6F1]">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <span
          className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#E4BA7A]"
          aria-hidden="true"
        />
        <span>
          Live Website Preview for {BUSINESS_INFO.name} —{" "}
          {BUSINESS_INFO.locality}
        </span>
      </div>
    </div>
  );
}
