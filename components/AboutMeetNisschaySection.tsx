"use client";

import React from "react";

interface AboutMeetNisschaySectionProps {
    className?: string;
    isEmbedded?: boolean;
}

export default function AboutMeetNisschaySection({
    className = "",
    isEmbedded = false,
}: AboutMeetNisschaySectionProps) {
    const processCards = [
        {
            id: "understand",
            step: "01",
            eyebrow: "01 · UNDERSTAND",
            title: "Understand",
            description: "Know your business, goals and the real problem to solve.",
        },
        {
            id: "build",
            step: "02",
            eyebrow: "02 · BUILD",
            title: "Build",
            description:
                "Design and develop the right solution using the best-fit technology.",
        },
        {
            id: "grow",
            step: "03",
            eyebrow: "03 · GROW",
            title: "Grow",
            description:
                "Launch, support and improve your solution as your business evolves.",
        },
    ];

    return (
        <section
            id="meet-nisschay"
            className={`relative w-full ${
                isEmbedded ? "py-6 sm:py-10" : "py-16 sm:py-20 lg:py-24"
            } bg-transparent select-none ${className}`}
        >
            <div className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
                {/* Signature Eyebrow Badge */}
                <div className="inline-flex items-center gap-2.5 mb-5">
                    <span
                        className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#075BFA]/15"
                        aria-hidden="true"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#075BFA]" />
                    </span>
                    <span
                        className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#075BFA] to-[#075BFA]/35"
                        aria-hidden="true"
                    />
                    <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                        MEET NISSCHAY
                    </span>
                </div>

                {/* Bold Display Heading matching Hero Editorial System */}
                <h2
                    className="font-display font-black tracking-[-0.035em] leading-[1.06] text-[#0047E8] mb-8 sm:mb-10"
                    style={{ fontSize: "clamp(2.2rem, 4.8vw, 4.25rem)" }}
                >
                    A technology partner for
                    <br />
                    growing businesses.
                </h2>

                {/* 2-Column Editorial Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-10 mb-12 sm:mb-14">
                    {/* Left Column: Vertical Blue Accent Bar + Lead Statement */}
                    <div className="lg:col-span-6 flex items-stretch gap-4 sm:gap-5 pr-0 lg:pr-4">
                        <div
                            className="w-[2.5px] bg-[#075BFA] rounded-full shrink-0"
                            aria-hidden="true"
                        />
                        <p className="text-base sm:text-lg lg:text-[19px] font-semibold text-[#07142F] leading-[1.58]">
                            Nisschay is a digital solutions company that uses modern engineering and AI to solve real business challenges and create practical, scalable solutions.
                        </p>
                    </div>

                    {/* Right Column: Hairline Divider + Supporting Copy */}
                    <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-10">
                        <p className="text-sm sm:text-base lg:text-[16.5px] text-slate-600 leading-[1.7] font-normal">
                            We build websites, custom applications, backend systems and AI-powered solutions. By combining the right technologies with a clear understanding of business needs, we simplify workflows, connect systems and help businesses operate more efficiently and grow with confidence.
                        </p>
                    </div>
                </div>

                {/* 3-Column Architectural Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-slate-200">
                    {processCards.map((card, idx) => (
                        <div
                            key={card.id}
                            className={`py-7 sm:py-8 ${
                                idx === 0
                                    ? "md:pr-8 md:border-r md:border-slate-200"
                                    : idx === 1
                                    ? "border-t md:border-t-0 border-slate-200 md:px-8 md:border-r md:border-slate-200"
                                    : "border-t md:border-t-0 border-slate-200 md:pl-8"
                            }`}
                        >
                            <div className="text-xs font-mono font-bold tracking-[0.18em] text-[#075BFA] uppercase mb-2.5">
                                {card.eyebrow}
                            </div>
                            <h3 className="text-xl sm:text-[22px] font-extrabold text-[#07142F] font-display tracking-tight mb-2">
                                {card.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed font-normal">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
