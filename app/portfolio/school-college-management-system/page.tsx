import React from "react";
import type { Metadata } from "next";
import EducationSystemClient from "./EducationSystemClient";

export const metadata: Metadata = {
  title: "School & College Management System | Campus ERP Software – Nisschay",
  description:
    "Explore Nisschay School & College Management System, a complete campus platform for student records, daily attendance, online fee collection, exam results, and parent WhatsApp updates.",
  keywords: [
    "School Management System",
    "College Management Software",
    "School ERP Software",
    "Student Information System",
    "Online Fee Collection Software",
    "Campus Attendance Tracking",
    "Exam Report Card Software",
    "Parent Communication App",
  ],
  alternates: {
    canonical: "/portfolio/school-college-management-system",
  },
  openGraph: {
    title: "School & College Management System | Campus ERP Software – Nisschay",
    description:
      "A connected campus management platform for schools and colleges with digital attendance, fee billing, exam report cards, and automated parent alerts.",
    url: "/portfolio/school-college-management-system",
    type: "website",
  },
};

export default function EducationProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nisschay School & College Management System",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, Cloud, Dedicated Server",
    description:
      "A complete school and college management platform built by Nisschay to organize student records, attendance, fee payments, exams, and parent communication in one place.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "Digital Student Directory & Profiles",
      "Biometric & Classroom Attendance Tracking",
      "Online Fee Collection & Receipt Generation",
      "Exam Scheduling & Automated Report Cards",
      "Automated Parent SMS & WhatsApp Alerts",
      "Faculty Timetable & Workload Management",
      "Transport & Bus Route Tracking",
      "Library & Inventory Management",
      "Dedicated Campus Database Architecture",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EducationSystemClient />
    </>
  );
}
