export type ServiceId =
  | "aligners-braces"
  | "cosmetic-laminates"
  | "root-canal-restorative"
  | "implants-rehabilitation"
  | "pediatric-care"
  | "emergency-dental";

export interface DentalService {
  readonly id: ServiceId;
  readonly index: string;
  readonly title: string;
  readonly focusTag: string;
  readonly shortSummary: string;
  readonly whatsappLabel: string;
}

export interface OperatingHourEntry {
  readonly day: string;
  readonly shortDay: string;
  readonly displayHours: string;
  readonly opens: string;
  readonly closes: string;
  readonly highlight?: string;
}

export interface ReviewTheme {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface ClinicAmenity {
  readonly id: string;
  readonly label: string;
  readonly category: "accessibility" | "facility" | "scheduling";
}

export const BUSINESS_INFO = {
  name: "Banjara Dental Hospital",
  leadDoctor: "Dr. Abdul Bari",
  address:
    "Inner Ring Rd, Mithila Nagar, Banjara Hills, Hyderabad, Telangana 500034",
  streetAddress: "Inner Ring Rd, Mithila Nagar, Banjara Hills",
  locality: "Mithila Nagar, Banjara Hills",
  city: "Hyderabad",
  state: "Telangana",
  postalCode: "500034",
  country: "IN",
  countryName: "India",
  phoneDisplay: "+91 98857 50869",
  phoneE164: "+919885750869",
  telHref: "tel:+919885750869",
  whatsappNumber: "919885750869",
  rating: 4.9,
  reviewCount: 142,
  googleMapsDirectionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Banjara Dental Hospital, Inner Ring Rd, Mithila Nagar, Banjara Hills, Hyderabad, Telangana 500034"
  )}`,
} as const;

export const DENTAL_SERVICES: readonly DentalService[] = [
  {
    id: "aligners-braces",
    index: "01",
    title: "Invisible Aligners & Conventional Braces",
    focusTag: "Scan-Guided Planning",
    shortSummary:
      "Digital scan-guided orthodontic planning with thorough outcome explanations for invisible aligners, alongside conventional braces for families.",
    whatsappLabel: "Invisible Aligners & Conventional Braces",
  },
  {
    id: "cosmetic-laminates",
    index: "02",
    title: "Cosmetic Dentistry & Smile Laminates",
    focusTag: "Including Fluorosis Care",
    shortSummary:
      "Tailored smile laminates and aesthetic restorative care, including focused fluorosis smile transformations.",
    whatsappLabel: "Cosmetic Dentistry & Smile Laminates",
  },
  {
    id: "root-canal-restorative",
    index: "03",
    title: "Root Canal Treatment (RCT) & Restorative Dentistry",
    focusTag: "Gentle Endodontic Care",
    shortSummary:
      "Painless root canal treatments and restorative dental care performed with calm precision to preserve natural teeth.",
    whatsappLabel: "Root Canal Treatment (RCT) & Restorative Dentistry",
  },
  {
    id: "implants-rehabilitation",
    index: "04",
    title: "Dental Implants & Smile Rehabilitation",
    focusTag: "Functional Restoration",
    shortSummary:
      "Comprehensive dental implant placement and full smile rehabilitation planned for lasting comfort and bite stability.",
    whatsappLabel: "Dental Implants & Smile Rehabilitation",
  },
  {
    id: "pediatric-care",
    index: "05",
    title: "Pediatric Dental Care",
    focusTag: "Family & Child Visits",
    shortSummary:
      "Gentle, reassuring dental care designed for children and adolescents in a friendly, unhurried clinic setting.",
    whatsappLabel: "Pediatric Dental Care",
  },
  {
    id: "emergency-dental",
    index: "06",
    title: "Emergency Dental Services",
    focusTag: "Open 7 Days a Week",
    shortSummary:
      "Prompt clinical evaluation and relief for acute dental pain or urgent concerns across extended weekday and weekend hours.",
    whatsappLabel: "Emergency Dental Services",
  },
] as const;

export const TIME_WINDOWS = [
  "Early 8:00 AM (Fri–Sat)",
  "Morning (9:00 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 4:30 PM)",
  "Evening (4:30 PM – 9:00 PM / 9:30 PM Mon)",
] as const;

export type TimeWindow = (typeof TIME_WINDOWS)[number];

export const OPERATING_HOURS: readonly OperatingHourEntry[] = [
  {
    day: "Monday",
    shortDay: "Mon",
    displayHours: "9:00 AM – 9:30 PM",
    opens: "09:00",
    closes: "21:30",
    highlight: "Open until 9:30 PM",
  },
  {
    day: "Tuesday",
    shortDay: "Tue",
    displayHours: "9:00 AM – 9:00 PM",
    opens: "09:00",
    closes: "21:00",
  },
  {
    day: "Wednesday",
    shortDay: "Wed",
    displayHours: "9:00 AM – 9:00 PM",
    opens: "09:00",
    closes: "21:00",
  },
  {
    day: "Thursday",
    shortDay: "Thu",
    displayHours: "9:00 AM – 9:00 PM",
    opens: "09:00",
    closes: "21:00",
  },
  {
    day: "Friday",
    shortDay: "Fri",
    displayHours: "8:00 AM – 9:00 PM",
    opens: "08:00",
    closes: "21:00",
    highlight: "Early 8:00 AM Weekend Opening",
  },
  {
    day: "Saturday",
    shortDay: "Sat",
    displayHours: "8:00 AM – 9:00 PM",
    opens: "08:00",
    closes: "21:00",
    highlight: "Early 8:00 AM Weekend Opening",
  },
  {
    day: "Sunday",
    shortDay: "Sun",
    displayHours: "9:00 AM – 9:00 PM",
    opens: "09:00",
    closes: "21:00",
  },
] as const;

export const REVIEW_THEMES: readonly ReviewTheme[] = [
  {
    id: "scan-aligners",
    title: "Scan-Based Aligner Planning",
    description:
      "Invisible aligner treatment plans paired with thorough scan-based outcome explanations before care begins.",
  },
  {
    id: "family-braces",
    title: "Conventional Braces for Families",
    description:
      "Consistent orthodontic guidance and conventional braces care trusted by parents, teens, and adults.",
  },
  {
    id: "laminates-fluorosis",
    title: "Cosmetic Laminates & Fluorosis Care",
    description:
      "Smile transformations using custom cosmetic laminates and dedicated dental fluorosis management.",
  },
  {
    id: "painless-rct",
    title: "Painless Root Canal Treatments",
    description:
      "Calm, painless root canal procedures focused on comfort and preserving natural tooth structure.",
  },
  {
    id: "dr-abdul-bari",
    title: "Gentle Care Led by Dr. Abdul Bari",
    description:
      "Attentive, professional clinical leadership by Dr. Abdul Bari with clear communication at every step.",
  },
  {
    id: "atmosphere-pricing",
    title: "Friendly Atmosphere & Affordable Pricing",
    description:
      "A welcoming, respectful clinic environment recognized for fair, affordable pricing and flexible plans.",
  },
] as const;

export const PAYMENT_OPTIONS: readonly string[] = [
  "Flexible Payment Plans",
  "Credit Cards",
  "Debit Cards",
  "Google Pay",
  "NFC Mobile Payments",
] as const;

export const CLINIC_AMENITIES: readonly ClinicAmenity[] = [
  {
    id: "appointments-recommended",
    label: "Appointments Recommended (Direct WhatsApp & Phone)",
    category: "scheduling",
  },
  {
    id: "wheelchair-seating",
    label: "Wheelchair-Accessible Seating",
    category: "accessibility",
  },
  {
    id: "wheelchair-restroom",
    label: "Wheelchair-Accessible Restroom",
    category: "accessibility",
  },
  {
    id: "nursing-room",
    label: "Dedicated Nursing Room",
    category: "facility",
  },
  {
    id: "clean-restroom",
    label: "Clean Patient Restroom",
    category: "facility",
  },
  {
    id: "lgbtq-friendly",
    label: "LGBTQ+ Friendly",
    category: "facility",
  },
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}`;
  const trimmed = message?.trim();
  if (!trimmed) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export function buildConsultationWhatsAppMessage(params: {
  serviceTitle: string;
  timeWindow: TimeWindow;
  patientName?: string;
  note?: string;
}): string {
  const lines = [
    `Hello ${BUSINESS_INFO.name}, I would like to request a consultation.`,
    `Treatment: ${params.serviceTitle}`,
    `Preferred Time: ${params.timeWindow}`,
  ];

  const cleanName = params.patientName?.trim();
  if (cleanName) {
    lines.push(`Patient Name: ${cleanName}`);
  }

  const cleanNote = params.note?.trim();
  if (cleanNote) {
    lines.push(`Note: ${cleanNote}`);
  }

  return lines.join("\n");
}

export function getOpeningHoursSpecification() {
  const grouped = new Map<
    string,
    { opens: string; closes: string; days: string[] }
  >();

  for (const entry of OPERATING_HOURS) {
    const key = `${entry.opens}-${entry.closes}`;
    const existing = grouped.get(key);
    if (existing) {
      existing.days.push(entry.day);
    } else {
      grouped.set(key, {
        opens: entry.opens,
        closes: entry.closes,
        days: [entry.day],
      });
    }
  }

  return Array.from(grouped.values()).map((group) => ({
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: group.days,
    opens: group.opens,
    closes: group.closes,
  }));
}
