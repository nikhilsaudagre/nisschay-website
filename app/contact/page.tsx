import NewContactView from "@/components/NewContactView";

export const metadata = {
    title: "Contact Us - Nisschay",
    description:
        "Have an idea, a business challenge or a software requirement? Contact Nisschay to discuss custom software development, web applications, AI integration and business automation solutions.",
};

export default function ContactPage() {
    return (
        <main className="relative min-h-screen pt-24 sm:pt-28 md:pt-32 pb-0 overflow-hidden bg-[var(--site-bg)]">
            {/* Multi-Layer Studio Atmospheric Lighting (Aligned with Global #F8F9FC) */}
            <div className="absolute inset-0 pointer-events-none -z-20 overflow-hidden" aria-hidden="true">
                {/* 1. Top Center Studio Spotlight */}
                <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-full blur-[110px] opacity-80 pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse at center, rgba(255, 255, 255, 1) 0%, rgba(248, 249, 252, 0.5) 70%, transparent 100%)",
                    }}
                />

                {/* 2. Soft Electric-Blue Ambient Orb Behind the Project Form */}
                <div 
                    className="absolute top-[260px] right-[5%] sm:right-[10%] w-[520px] h-[520px] rounded-full blur-[130px] opacity-25 pointer-events-none"
                    style={{
                        background: "radial-gradient(circle, rgba(7, 91, 250, 0.16) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 80%)",
                    }}
                />

                {/* 3. Subtle Sky-Blue Ambient Glow Behind Left Contact Cards */}
                <div 
                    className="absolute top-[320px] left-[5%] w-[480px] h-[480px] rounded-full blur-[120px] opacity-20 pointer-events-none"
                    style={{
                        background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(7, 91, 250, 0.05) 60%, transparent 80%)",
                    }}
                />

                {/* 4. Base Studio Lighting Gradient (Smoothly blending with #F8F9FC) */}
                <div 
                    className="absolute inset-0 pointer-events-none -z-10"
                    style={{
                        background: "radial-gradient(ellipse 90% 60% at 50% 0%, #FFFFFF 0%, #F8F9FC 60%, #F1F4F9 100%)",
                    }}
                />
            </div>

            <NewContactView />
        </main>
    );
}
