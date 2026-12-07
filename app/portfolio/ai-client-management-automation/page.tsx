import React from "react";
import type { Metadata } from "next";
import AIAutomationClient from "./AIAutomationClient";

export const metadata: Metadata = {
  title: "AI-Powered Client Management & Automation | CRM & WhatsApp AI – Nisschay",
  description:
    "Explore Nisschay AI-Powered Client Management & Automation, a practical system that captures leads, replies on WhatsApp 24/7, sends instant PDF quotes, and organizes daily follow-ups.",
  keywords: [
    "AI Client Management",
    "AI Chatbot Development",
    "WhatsApp Business Automation",
    "Automated Lead Capture",
    "Instant Quote Generator",
    "Custom CRM Software",
    "Business Process Automation",
  ],
  alternates: {
    canonical: "/portfolio/ai-client-management-automation",
  },
  openGraph: {
    title: "AI-Powered Client Management & Automation | CRM & WhatsApp AI – Nisschay",
    description:
      "Turn customer conversations into organized business workflows with 24/7 AI replies, automatic lead tracking, quote PDFs, and calendar booking.",
    url: "/portfolio/ai-client-management-automation",
    type: "website",
  },
};

export default function AIAutomationProjectPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Nisschay AI-Powered Client Management & Automation",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud, WhatsApp Business API",
    description:
      "An intelligent client management and automation platform engineered by Nisschay to capture leads, answer enquiries 24/7 via AI, generate PDF quotes, and organize follow-ups.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "24/7 AI Assistant for WhatsApp & Website",
      "Automatic Lead Capture & CRM Pipeline",
      "Instant PDF Quote & Proposal Generation",
      "Calendar Availability Check & Booking",
      "Automated Follow-Up Reminders",
      "Team Inbox & Human Handover",
      "Daily Conversion & Revenue Reports",
      "Dedicated Business Database",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AIAutomationClient />
    </>
  );
}
