"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// =========================================================================
// INDUSTRIES DATA (EXACT ORIGINAL CONTENT PRESERVED)
// =========================================================================
export interface IndustryItem {
    id: string;
    number: string;
    category: string;
    title: string;
    description: string;
    href: string;
    image: string;
    imageAlt: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
    {
        id: "healthcare",
        number: "01",
        category: "HEALTHCARE",
        title: "Healthcare & Clinics",
        description:
            "Clinic websites, appointment systems, patient management and workflow automation.",
        href: "/services?industry=healthcare#consultation",
        image: "/images/industries/healthcare_light.webp",
        imageAlt:
            "Modern 3D healthcare clinic building with glowing medical cross and stethoscope",
    },
    {
        id: "education",
        number: "02",
        category: "EDUCATION",
        title: "Education & E-Learning",
        description:
            "Learning platforms, student management systems and digital education solutions.",
        href: "/services?industry=education#consultation",
        image: "/images/industries/education_light.webp",
        imageAlt:
            "3D graduation cap resting on books next to a glowing e-learning laptop screen",
    },
    {
        id: "retail",
        number: "03",
        category: "RETAIL & E-COMMERCE",
        title: "Retail & E-Commerce",
        description:
            "E-commerce websites, inventory management, order systems and business automation.",
        href: "/services?industry=retail#consultation",
        image: "/images/industries/retail_light.webp",
        imageAlt:
            "3D wire shopping cart with packages, shopping bag, and online retail elements",
    },
    {
        id: "startups",
        number: "04",
        category: "STARTUPS",
        title: "Startups & Entrepreneurs",
        description:
            "MVP development, business websites, custom applications and AI-powered tools.",
        href: "/services?industry=startups#consultation",
        image: "/images/industries/startups_light.webp",
        imageAlt:
            "3D space rocket launching into the sky with cloud exhaust plumes",
    },
    {
        id: "professional-services",
        number: "05",
        category: "PROFESSIONAL SERVICES",
        title: "Professional Services",
        description:
            "Business websites, customer portals, CRM systems and custom workflow solutions.",
        href: "/services?industry=professional-services#consultation",
        image: "/images/industries/professional_services_light.webp",
        imageAlt:
            "3D executive briefcase, digital dashboard tablet with analytics and bar chart",
    },
];

// =========================================================================
// INDUSTRY CARD (MATCHED TO SERVICE CARD STYLE)
// =========================================================================
function IndustryCard({ item }: { item: IndustryItem }) {
    return (
        <Link
            href={item.href}
            aria-label={`${item.title}: ${item.description}`}
            className="group shrink-0 w-[290px] sm:w-[330px] lg:w-[345px] bg-white rounded-[26px] border border-slate-200 hover:border-slate-300 shadow-[0_4px_20px_rgba(0,0,0,0.035)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer select-none"
        >
            {/* Immersed Top Artwork Area: Brand-blue gradient fading into white */}
            <div className="relative w-full h-[195px] sm:h-[205px] bg-gradient-to-b from-[#DBEAFE]/92 via-[#EFF6FF]/65 to-white flex items-center justify-center overflow-hidden">
                <div className="relative w-[82%] h-[82%] flex items-center justify-center group-hover:scale-105 transition-transform duration-500 ease-out">
                    <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 290px, 345px"
                        className="object-contain mix-blend-multiply opacity-95 [mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)] pointer-events-none"
                    />
                </div>
                {/* Smooth bottom white dissolve */}
                <div
                    className="absolute bottom-0 inset-x-0 h-11 bg-gradient-to-t from-white via-white/30 to-transparent pointer-events-none"
                    aria-hidden="true"
                />
            </div>

            {/* Card Details */}
            <div className="px-6 pt-1 pb-7 flex-1 flex flex-col">
                {/* Category Pill */}
                <div className="inline-flex items-center gap-1.5 self-start bg-[#F8FAFC] border border-slate-200 rounded-full px-3 py-1 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#075BFA]" />
                    <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#075BFA] uppercase">
                        {item.category}
                    </span>
                </div>

                {/* Industry Title */}
                <h3 className="text-[18px] sm:text-[19px] font-bold text-[#07142F] tracking-[-0.02em] leading-snug mb-2 group-hover:text-[#075BFA] transition-colors duration-200">
                    {item.title}
                </h3>

                {/* Exact Description */}
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                    {item.description}
                </p>
            </div>
        </Link>
    );
}

// =========================================================================
// MAIN INDUSTRIES SECTION
// =========================================================================
export default function IndustriesSection() {
    // 2x duplicated array for seamless continuous CSS marquee loop
    const marqueeCards = [...INDUSTRIES_DATA, ...INDUSTRIES_DATA];

    return (
        <section
            id="industries"
            className="relative w-full overflow-hidden bg-transparent py-16 sm:py-20 lg:py-24"
        >
            {/* Section Header Container (2-Column Editorial) */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
                    <div className="lg:col-span-7">
                        {/* Signature Original Eyebrow Badge */}
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span
                                className="h-px w-8 bg-[#075BFA]/40"
                                aria-hidden="true"
                            />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                INDUSTRIES WE SERVE
                            </span>
                        </div>

                        {/* Semantic H2 Heading */}
                        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                            Industries We Build For
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        {/* Supporting Paragraph */}
                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                            Nisschay delivers technology solutions that address real business challenges across different industries. From custom software and web applications to AI-powered automation, we build solutions around the way businesses work.
                        </p>
                    </div>
                </div>
            </div>

            {/* ================================================================
                CONTINUOUS AUTOMATIC SCROLL MARQUEE (DESKTOP & MOBILE)
                No manual navigator — smooth infinite loop, pauses on hover
            ================================================================ */}
            <div className="relative w-full overflow-hidden py-3">
                <div
                    className="flex gap-5 sm:gap-6 pr-5 sm:pr-6 w-max animate-[industries-marquee_32s_linear_infinite] hover:[animation-play-state:paused] will-change-transform"
                >
                    {marqueeCards.map((item, idx) => (
                        <IndustryCard key={`${item.id}-${idx}`} item={item} />
                    ))}
                </div>

                {/* Soft Left & Right Edge Fades */}
                <div
                    className="hidden sm:block absolute inset-y-0 left-0 w-16 md:w-24 bg-gradient-to-r from-[var(--site-bg,#FFFFFF)] to-transparent pointer-events-none z-10"
                    aria-hidden="true"
                />
                <div
                    className="hidden sm:block absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-[var(--site-bg,#FFFFFF)] to-transparent pointer-events-none z-10"
                    aria-hidden="true"
                />
            </div>

            {/* Keyframes for seamless 50% infinite loop */}
            <style jsx>{`
                @keyframes industries-marquee {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(-50%, 0, 0);
                    }
                }
            `}</style>
        </section>
    );
}
