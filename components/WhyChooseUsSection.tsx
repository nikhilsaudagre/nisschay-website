"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
    FiUsers,
    FiLayers,
    FiCalendar,
    FiCode,
    FiHeadphones,
} from "react-icons/fi";

interface BenefitCardItem {
    number: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
}

const BENEFIT_CARDS: BenefitCardItem[] = [
    {
        number: "01",
        title: "Work Directly with Your Development Team",
        description:
            "Collaborate with the people who plan, design and build your solution.",
        icon: FiUsers,
    },
    {
        number: "02",
        title: "Custom Software Built Around Your Business",
        description:
            "Solutions designed for your unique workflows, goals and long-term growth.",
        icon: FiLayers,
    },
    {
        number: "03",
        title: "Transparent Scope, Pricing & Timelines",
        description:
            "Know what's being built, how much it costs and when it will be delivered from day one.",
        icon: FiCalendar,
    },
    {
        number: "04",
        title: "Practical Web, Software & AI Solutions",
        description:
            "The right mix of modern technologies to solve real business problems.",
        icon: FiCode,
    },
    {
        number: "05",
        title: "Ongoing Technical Support & Improvements",
        description:
            "Get reliable support, updates and continuous enhancements as your business grows.",
        icon: FiHeadphones,
    },
];

export default function WhyChooseUsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeItem = BENEFIT_CARDS[activeIndex];
    const ActiveIcon = activeItem.icon;

    return (
        <section
            id="why-choose-us"
            className="relative w-full py-16 sm:py-20 lg:py-24 bg-transparent overflow-hidden"
            aria-label="Why Businesses Choose Nisschay"
        >
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* ========================================================
                    2-COLUMN HERO-MATCHED EDITORIAL HEADER
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-10 sm:mb-12">
                    <div className="lg:col-span-7">
                        {/* Signature Eyebrow Badge */}
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                WHY BUSINESSES CHOOSE NISSCHAY
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                            A Technology Partner for<br className="hidden sm:inline" /> Real Business Growth.
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        {/* Supporting Paragraph */}
                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                            Nisschay combines web development, custom software engineering and AI-powered solutions with a practical, customer-focused approach.
                        </p>
                    </div>
                </div>

                {/* ========================================================
                    INTERACTIVE SPLIT STAGE
                    Left: 5 Interactive Tabs | Right: Visual Stage + Spotlight Card
                ======================================================== */}
                <div className="bg-white rounded-[28px] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.04)] p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-stretch">
                    
                    {/* Left Side: 5 Interactive Selector Tabs */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
                        {BENEFIT_CARDS.map((card, index) => {
                            const Icon = card.icon;
                            const isActive = activeIndex === index;

                            return (
                                <button
                                    key={card.number}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    className={`w-full text-left px-4 py-3.5 sm:py-4 rounded-2xl border flex items-center gap-3.5 transition-all duration-200 cursor-pointer ${
                                        isActive
                                            ? "border-[#075BFA] bg-gradient-to-r from-[#EFF6FF] to-white shadow-[0_4px_16px_rgba(7,91,250,0.08)]"
                                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                                    }`}
                                >
                                    <span
                                        className={`font-mono text-xs font-extrabold select-none transition-colors duration-200 ${
                                            isActive ? "text-[#075BFA]" : "text-slate-400"
                                        }`}
                                    >
                                        {card.number}
                                    </span>

                                    <span
                                        className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 transition-all duration-200 ${
                                            isActive
                                                ? "bg-[#075BFA] text-white"
                                                : "bg-[#EFF6FF] text-[#075BFA]"
                                        }`}
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                    </span>

                                    <span
                                        className={`text-sm sm:text-[14.5px] font-bold leading-snug transition-colors duration-200 ${
                                            isActive ? "text-[#075BFA]" : "text-[#07142F]"
                                        }`}
                                    >
                                        {card.title}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Side: Visual Stage with Building + Floating Glass Spotlight Card */}
                    <div className="lg:col-span-7 relative rounded-[22px] border border-slate-200 overflow-hidden min-h-[320px] sm:min-h-[390px] flex flex-col justify-end bg-[#EFF6FF]">
                        <Image
                            src="/nisschay-building-cutout.webp"
                            alt="Nisschay modern glass architectural building"
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover object-[center_35%] scale-[1.06] select-none pointer-events-none"
                            priority
                        />

                        {/* Subtle readability gradient */}
                        <div
                            className="absolute inset-0 bg-gradient-to-b from-[#07142F]/5 via-[#07142F]/15 to-[#07142F]/55 pointer-events-none"
                            aria-hidden="true"
                        />

                        {/* Floating Glass Spotlight Detail Card */}
                        <div
                            key={activeItem.number}
                            className="relative z-10 m-4 sm:m-6 bg-white/95 backdrop-blur-md rounded-[20px] border border-white/90 p-5 sm:p-6 shadow-[0_12px_32px_rgba(7,20,47,0.14)] animate-in fade-in duration-200"
                        >
                            <div className="flex items-center gap-3 mb-2.5">
                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] bg-[#075BFA] text-white flex items-center justify-center shrink-0">
                                    <ActiveIcon size={19} aria-hidden="true" />
                                </div>
                                <span className="font-mono text-xs font-extrabold text-[#075BFA] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
                                    {activeItem.number}
                                </span>
                            </div>

                            <h3 className="text-lg sm:text-xl font-extrabold text-[#07142F] tracking-tight leading-snug mb-1.5">
                                {activeItem.title}
                            </h3>

                            <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-normal">
                                {activeItem.description}
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
