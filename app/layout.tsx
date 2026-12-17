import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import {
  BUSINESS_INFO,
  getOpeningHoursSpecification,
} from "@/lib/business";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const pageTitle =
  "Banjara Dental Hospital | Specialty Dental Care in Banjara Hills, Hyderabad";
const pageDescription =
  "Banjara Dental Hospital led by Dr. Abdul Bari at Inner Ring Rd, Mithila Nagar, Banjara Hills, Hyderabad 500034. Rated 4.9 across 142 Google reviews for invisible aligners, smile laminates, dental implants, painless root canals, and flexible payment plans.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    locale: "en_IN",
  },
};

const dentistJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: BUSINESS_INFO.name,
  telephone: BUSINESS_INFO.phoneE164,
  hasMap: BUSINESS_INFO.googleMapsDirectionsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_INFO.streetAddress,
    addressLocality: BUSINESS_INFO.city,
    addressRegion: BUSINESS_INFO.state,
    postalCode: BUSINESS_INFO.postalCode,
    addressCountry: BUSINESS_INFO.country,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(BUSINESS_INFO.rating),
    reviewCount: String(BUSINESS_INFO.reviewCount),
  },
  openingHoursSpecification: getOpeningHoursSpecification(),
  paymentAccepted:
    "Flexible Payment Plans, Credit Card, Debit Card, Google Pay, NFC Mobile Payments",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair-accessible seating",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Wheelchair-accessible restroom",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Nursing room",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Restroom",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "LGBTQ+ friendly",
      value: true,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} overflow-x-hidden`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#F8F6F1] font-sans text-[#1E293B] antialiased selection:bg-[#0F1E2E] selection:text-[#F8F6F1]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
