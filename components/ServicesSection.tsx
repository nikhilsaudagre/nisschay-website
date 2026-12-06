"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// =========================================================================
// CRISP VECTOR ICONS FOR SERVICE PILLS
// =========================================================================
function MonitorIcon() {
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
    );
}

function LayersIcon() {
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
        </svg>
    );
}

function CodeIcon() {
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
        </svg>
    );
}

function AIChipIcon() {
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <rect x="9" y="9" width="6" height="6" />
            <line x1="9" y1="1" x2="9" y2="4" />
            <line x1="15" y1="1" x2="15" y2="4" />
            <line x1="9" y1="20" x2="9" y2="23" />
            <line x1="15" y1="20" x2="15" y2="23" />
            <line x1="20" y1="9" x2="23" y2="9" />
            <line x1="20" y1="14" x2="23" y2="14" />
            <line x1="1" y1="9" x2="4" y2="9" />
            <line x1="1" y1="14" x2="4" y2="14" />
        </svg>
    );
}

function CloudIcon() {
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
    );
}

// =========================================================================
// SERVICES SECTION CONTENT
// =========================================================================
export const SERVICES_SECTION_DATA = {
    eyebrow: "OUR SERVICES",
    heading: {
        line1Before: "Build Better Digital",
        products: "Products",
        with: "with",
        accent: "Software & AI",
    },
    description:
        "Nisschay develops modern websites, web applications and intelligent software that help businesses improve efficiency and serve customers better.",
    services: [
        {
            id: "website-development",
            title: "Website & Web Development",
            description:
                "We build fast, mobile-friendly websites that help your business get more customers.",
            href: "/services?service=web-saas#service-breakdown",
            image: "/images/services/solutions/business-websites.webp",
            gradient: "from-[#DBEAFE]/95 via-[#EFF6FF]/70 to-white",
            iconBg: "bg-[#EFF6FF]",
            icon: MonitorIcon,
        },
        {
            id: "web-app-development",
            title: "Web Application Development",
            description:
                "We create web applications that make your business work easier and faster.",
            href: "/services?service=web-saas#service-breakdown",
            image: "/images/services/solutions/custom-applications.webp",
            gradient: "from-[#E0E7FF]/95 via-[#EEF2FF]/70 to-white",
            iconBg: "bg-[#EEF2FF]",
            icon: LayersIcon,
        },
        {
            id: "custom-software",
            title: "Custom Software Development",
            description:
                "We build custom software to solve your business problems and improve efficiency.",
            href: "/services?service=custom-software#service-breakdown",
            image: "/images/services/solutions/management-systems.webp",
            gradient: "from-[#E0F2FE]/95 via-[#F0F9FF]/70 to-white",
            iconBg: "bg-[#F0F9FF]",
            icon: CodeIcon,
        },
        {
            id: "ai-development",
            title: "AI Development & Automation",
            description:
                "We use AI and automation to save time, reduce manual work and improve productivity.",
            href: "/services?service=ai-automation#service-breakdown",
            image: "/images/services/solutions/ai-assistants.webp",
            gradient: "from-[#DBEAFE]/90 via-[#ECFEFF]/65 to-white",
            iconBg: "bg-[#EFF6FF]",
            icon: AIChipIcon,
        },
        {
            id: "cloud-devops",
            title: "Cloud, DevOps & IT Support",
            description:
                "We set up, deploy and manage your software on the cloud and provide ongoing technical support.",
            href: "/services?service=cloud-devops#service-breakdown",
            image: "/images/services/solutions/workflow-automation.webp",
            gradient: "from-[#E0F2FE]/95 via-[#EFF6FF]/70 to-white",
            iconBg: "bg-[#EFF6FF]",
            icon: CloudIcon,
        },
    ],
} as const;

// =========================================================================
// IMMERSED SERVICE CARD
// =========================================================================
function ImmersedServiceCard({
    service,
}: {
    service: (typeof SERVICES_SECTION_DATA.services)[number];
}) {
    const Icon = service.icon;

    return (
        <Link
            id={`service-card-${service.id}`}
            href={service.href}
            aria-label={`${service.title}: ${service.description}`}
            className="scroll-mt-28 group relative bg-white rounded-[26px] border border-slate-200 hover:border-slate-300 shadow-[0_4px_20px_rgba(0,0,0,0.035)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer select-none"
        >
            {/* Immersed Top Artwork Area: Edge-to-edge gradient fading into white */}
            <div
                className={`relative w-full h-[215px] sm:h-[225px] bg-gradient-to-b ${service.gradient} overflow-hidden`}
            >
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center mix-blend-multiply opacity-95 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] group-hover:scale-105 transition-transform duration-500 ease-out pointer-events-none"
                />
                {/* Smooth bottom white dissolve */}
                <div
                    className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-white via-white/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                />
            </div>

            {/* Card Details */}
            <div className="px-6 sm:px-7 pt-1 pb-7 relative z-10 flex-1 flex flex-col">
                {/* Icon + Title Pill */}
                <div className="inline-flex items-center gap-2.5 self-start bg-[#F8FAFC] border border-slate-200 rounded-full py-1.5 pl-2 pr-4 mb-3.5 shadow-[0_2px_8px_rgba(7,20,47,0.03)]">
                    <span
                        className={`w-7 h-7 rounded-full ${service.iconBg} flex items-center justify-center shrink-0`}
                    >
                        <Icon />
                    </span>
                    <h3 className="text-[15.5px] sm:text-[16.5px] font-bold text-[#07142F] tracking-[-0.02em] leading-snug group-hover:text-[#075BFA] transition-colors duration-200">
                        {service.title}
                    </h3>
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-normal">
                    {service.description}
                </p>
            </div>
        </Link>
    );
}

// =========================================================================
// MAIN SERVICES SECTION
// =========================================================================
export default function ServicesSection() {
    return (
        <section
            id="services"
            className="relative w-full overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28"
        >
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
                
                {/* ========================================================
                    SECTION HEADER (HERO-MATCHED 2-COLUMN EDITORIAL)
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                {SERVICES_SECTION_DATA.eyebrow}
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                            {SERVICES_SECTION_DATA.heading.line1Before}{" "}
                            {SERVICES_SECTION_DATA.heading.products} <br className="hidden sm:inline" />
                            {SERVICES_SECTION_DATA.heading.with}{" "}
                            <span>{SERVICES_SECTION_DATA.heading.accent}</span>
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed">
                            {SERVICES_SECTION_DATA.description}
                        </p>
                    </div>
                </div>

                {/* ========================================================
                    FIVE IMMERSED SERVICE CARDS
                    Row 1: 3 Cards | Row 2: 2 Full-Width Flush Cards
                ======================================================== */}
                <div className="space-y-6 sm:space-y-7">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
                        {SERVICES_SECTION_DATA.services.slice(0, 3).map((service) => (
                            <ImmersedServiceCard key={service.id} service={service} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
                        {SERVICES_SECTION_DATA.services.slice(3, 5).map((service) => (
                            <ImmersedServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
