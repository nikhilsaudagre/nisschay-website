import React from "react";
import type { Metadata } from "next";
import HealthcareSystemClient from "./HealthcareSystemClient";

export const metadata: Metadata = {
  title: "Healthcare Management System | Clinic & Hospital Software – Nisschay",
  description:
    "Explore Nisschay Healthcare Management System, a connected clinic and hospital software solution with online appointment booking, token tracking, patient management, billing, AI assistance and WhatsApp integration.",
  keywords: [
    "Healthcare Management System",
    "Hospital Management Software",
    "Clinic ERP Software",
    "Live Token Tracking",
    "Online Doctor Slot Booking",
    "OPD Management Software",
    "WhatsApp Healthcare Integration",
    "Patient Management System",
    "Medical Billing Software",
  ],
  alternates: {
    canonical: "/portfolio/healthcare-management-system",
  },
  openGraph: {
    title: "Healthcare Management System | Clinic & Hospital Software – Nisschay",
    description:
      "A connected healthcare operations platform for modern clinics and hospitals with live slot booking, token queue, billing, AI assistance and WhatsApp notifications.",
    url: "/portfolio/healthcare-management-system",
    type: "website",
  },
};

export default function HealthcareProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Nisschay Healthcare Management System",
    "applicationCategory": "HealthApplication",
    "operatingSystem": "Web, Cloud, Dedicated Server",
    "description":
      "An all-in-one connected clinic and hospital management software solution engineered by Nisschay with real-time slot booking, live token queue tracking, electronic patient records, billing, AI intelligence, and WhatsApp automation.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock"
    },
    "featureList": [
      "Live Slot Booking with Real-Time Availability",
      "Live Token Tracking with Online Queue Status",
      "Comprehensive Patient Profile & Medical History",
      "OPD Queue & Doctor Appointment Management",
      "Instant Billing, Invoicing & POS",
      "Daily OPD & Financial Reports with PDF/Excel Export",
      "Personal Isolated Database Architecture",
      "AI Integrated Patient Insights",
      "Automated WhatsApp Communication & Prescriptions"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HealthcareSystemClient />
    </>
  );
}
