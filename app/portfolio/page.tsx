import PortfolioHeroSection from "@/components/PortfolioHeroSection";
import WorkSection from "@/components/WorkSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import PortfolioFAQSection from "@/components/PortfolioFAQSection";
import PortfolioCTASection from "@/components/PortfolioCTASection";

export const metadata = {
    title: "Our Portfolio - Nisschay",
    description: "Explore selected websites, applications and intelligent solutions designed to solve real business challenges.",
};

export default function PortfolioPage() {
    return (
        <main className="relative bg-[var(--site-bg)] min-h-screen">
            <PortfolioHeroSection />
            <WorkSection />
            <CapabilitiesSection />
            <PortfolioFAQSection />
            <PortfolioCTASection />
        </main>
    );
}
