import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import HeroServicePathPills from "@/components/HeroServicePathPills";
import QuoteSection from "@/components/QuoteSection";
import MeetNisschaySection from "@/components/MeetNisschaySection";
import ServicesSection from "@/components/ServicesSection";
import IndustriesSection from "@/components/IndustriesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ProcessSection from "@/components/ProcessSection";
import HomeTechStackSection from "@/components/HomeTechStackSection";
import CTASection from "@/components/CTASection";
import ScrollRevealSection from "@/components/ScrollRevealSection";

export const metadata: Metadata = {
  title: "Nisschay | High-Performance Software Engineering & AI Solutions",
  description:
    "We build custom business software, modern web applications, and practical AI automation that save you time and help your business grow. Discover Nisschay.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="relative bg-[var(--site-bg)] min-h-screen overflow-x-clip">
      <HeroSection />
      <HeroServicePathPills />
      <div
        className="relative z-10 bg-[var(--site-bg)]"
        style={{ borderTopLeftRadius: "40px", borderTopRightRadius: "40px" }}
      >
        <ScrollRevealSection direction="up">
          <ServicesSection />
        </ScrollRevealSection>
        <ScrollRevealSection direction="right">
          <IndustriesSection />
        </ScrollRevealSection>
        <QuoteSection />
        <ScrollRevealSection direction="right">
          <MeetNisschaySection />
        </ScrollRevealSection>
        <ScrollRevealSection direction="left">
          <WhyChooseUsSection />
        </ScrollRevealSection>
        <ScrollRevealSection opacityOnly>
          <ProcessSection />
        </ScrollRevealSection>
        <ScrollRevealSection direction="right">
          <HomeTechStackSection />
        </ScrollRevealSection>
        <ScrollRevealSection direction="left">
          <CTASection />
        </ScrollRevealSection>
      </div>
    </main>
  );
}

