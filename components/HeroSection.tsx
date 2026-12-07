"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
    const { scrollY } = useScroll();

    // Capsule hands off cleanly to the fixed z-30 flying path pills as soon as scroll starts
    const capsuleOpacity = useTransform(scrollY, [0, 28], [1, 0]);

    const scrollToServiceCard = (cardId: string) => {
        const el = document.getElementById(cardId);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-[#075BFA]", "ring-offset-4");
        setTimeout(() => {
            el.classList.remove("ring-2", "ring-[#075BFA]", "ring-offset-4");
        }, 1600);
    };
    return (
        <section 
            id="home" 
            className="sticky top-0 z-0 min-h-[100svh] flex flex-col items-center justify-center lg:justify-between overflow-x-clip pt-20 sm:pt-24 lg:pt-28 pb-10 lg:pb-10"
            style={{
                background: "linear-gradient(180deg, rgb(3, 10, 26) 0%, rgb(5, 22, 60) 24%, rgb(8, 48, 136) 48%, rgb(7, 91, 250) 68%, rgb(56, 189, 248) 79%, rgb(186, 230, 253) 89%, rgb(224, 242, 254) 95%, var(--site-bg) 100%)",
            }}
        >
            {/* Tasteskill-Style Radiant Sun-Core (Lower-Center Luminous Glow) */}
            <div 
                className="absolute inset-0 pointer-events-none -z-10 overflow-hidden" 
                aria-hidden="true"
            >
                {/* 1. Luminous Radiant Core */}
                <div 
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] sm:w-[1300px] h-[450px] sm:h-[580px] pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse 65% 55% at 50% 65%, rgba(56, 189, 248, 0.72) 0%, rgba(7, 91, 250, 0.48) 28%, rgba(7, 91, 250, 0.16) 55%, transparent 75%)",
                    }}
                />

                {/* 2. Seamless Bottom Merge Veil */}
                <div 
                    className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                    style={{
                        background: "linear-gradient(to top, var(--site-bg) 0%, rgba(255, 255, 255, 0.65) 45%, transparent 100%)",
                    }}
                />

                {/* 2. Soft Upper Atmospheric Veil for High-Contrast Text Clarity */}
                <div 
                    className="absolute inset-x-0 top-0 h-[60%] pointer-events-none"
                    style={{
                        background: "linear-gradient(180deg, rgba(3, 10, 26, 0.40) 0%, rgba(3, 10, 26, 0) 100%)",
                    }}
                />
            </div>

            {/* Central Content Container */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 xs:px-5 sm:px-8 md:px-10 lg:px-12 flex flex-col items-center text-center my-auto">

                {/* 1. Main H1 Headline */}
                <h1 className="font-display font-bold tracking-[-0.035em] text-center text-[32px] xs:text-[36px] sm:text-[44px] md:text-[52px] lg:text-[clamp(44px,4.4vw,64px)] leading-[1.08] sm:leading-[1.05] max-w-[1000px] mx-auto mb-4 sm:mb-5 drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
                    {/* Mobile Line Structure */}
                    <span className="sm:hidden block">
                        <span className="block text-white">Grow Your Business with</span>
                        <span className="block text-white mt-0.5">Custom Software,</span>
                        <span className="block text-white mt-0.5">
                            AI &amp; Technology.
                            
                        </span>
                    </span>

                    {/* Tablet & Desktop Line Structure */}
                    <span className="hidden sm:inline">
                        <span className="block text-white">
                            Grow Your Business with
                        </span>
                        <span className="block text-white mt-0.5 sm:mt-1">
                            Custom Software, AI &amp;
                        </span>
                        <span className="block text-white mt-0.5 sm:mt-1">
                            Technology.
                            
                        </span>
                    </span>
                </h1>

                {/* 2. Supporting Paragraph */}
                <p className="text-blue-50/90 font-sans text-center text-[14px] xs:text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-relaxed sm:leading-[1.6] max-w-[650px] mx-auto mb-6 sm:mb-7 drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)] font-normal">
                    <strong className="text-white font-semibold">Nisschay</strong> is a technology partner helping businesses build practical custom software, modern websites and AI automation that save daily work and help your business grow.
                </p>

                {/* 3. CTA Buttons (Crisp Pure White + Frosted Glass) */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-[320px] sm:max-w-none sm:w-auto">
                    {/* Primary CTA: Solid Crisp White Button */}
                    <Link
                        href="/contact"
                        className="group relative w-full sm:w-auto h-[48px] inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 bg-white hover:bg-sky-50 text-[#07142F] text-sm sm:text-[15px] font-bold tracking-[-0.01em] rounded-full shadow-[0_8px_24px_rgba(3,10,26,0.35)] hover:shadow-[0_12px_32px_rgba(3,10,26,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white box-border"
                    >
                        <span>Discuss Your Project</span>
                        <ArrowRight className="w-4 h-4 text-[#075BFA] transition-transform duration-200 ease-out group-hover:translate-x-1" />
                    </Link>

                    {/* Secondary CTA: Frosted Glass Pill */}
                    <Link
                        href="/services"
                        className="w-full sm:w-auto h-[48px] inline-flex items-center justify-center px-7 sm:px-8 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-[15px] font-semibold tracking-[-0.01em] rounded-full border border-white/25 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white box-border"
                    >
                        Explore Our Services
                    </Link>
                </div>

            </div>

            {/* 4. Capability Highlights: Desktop-Only 5-Column Partitioned Strip (Hidden on Mobile) */}
            <motion.div
                style={{ opacity: capsuleOpacity }}
                className="hidden lg:block relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mt-4 sm:mt-6 lg:mt-8"
            >
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-3 gap-y-1 lg:gap-0 lg:divide-x lg:divide-[#07142F]/15 rounded-2xl bg-white/95 border border-white/80 p-3 sm:p-4 shadow-sm lg:bg-transparent lg:border-0 lg:shadow-none lg:p-0 lg:rounded-none">
                    {/* Highlight 1 */}
                    <button
                        id="hero-pill-1"
                        type="button"
                        onClick={() => scrollToServiceCard("service-card-website-development")}
                        className="flex items-center gap-2.5 lg:gap-3.5 py-2 lg:py-2 lg:px-5 lg:first:pl-1 cursor-pointer group/pill hover:opacity-85 transition-opacity text-left"
                    >
                        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-[12px] lg:rounded-[14px] bg-white/90 border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0 shadow-[0_4px_12px_rgba(7,20,47,0.05)] group-hover/pill:scale-105 transition-transform">
                            <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="2" y="3" width="20" height="14" rx="2" />
                                <line x1="8" y1="21" x2="16" y2="21" />
                                <line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                        </div>
                        <div className="text-left leading-tight min-w-0">
                            <span className="block text-[9px] lg:text-[10px] font-bold tracking-[0.18em] text-[#075BFA] mb-0.5">01</span>
                            <span className="block font-bold text-[#07142F] text-[12.5px] sm:text-[14px] lg:text-base font-outfit tracking-[-0.015em]">
                                Website Development
                            </span>
                        </div>
                    </button>

                    {/* Highlight 2 */}
                    <button
                        id="hero-pill-2"
                        type="button"
                        onClick={() => scrollToServiceCard("service-card-web-app-development")}
                        className="flex items-center gap-2.5 lg:gap-3.5 py-2 lg:py-2 lg:px-5 cursor-pointer group/pill hover:opacity-85 transition-opacity text-left"
                    >
                        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-[12px] lg:rounded-[14px] bg-white/90 border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0 shadow-[0_4px_12px_rgba(7,20,47,0.05)] group-hover/pill:scale-105 transition-transform">
                            <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                                <polyline points="2 17 12 22 22 17" />
                                <polyline points="2 12 12 17 22 12" />
                            </svg>
                        </div>
                        <div className="text-left leading-tight min-w-0">
                            <span className="block text-[9px] lg:text-[10px] font-bold tracking-[0.18em] text-[#075BFA] mb-0.5">02</span>
                            <span className="block font-bold text-[#07142F] text-[12.5px] sm:text-[14px] lg:text-base font-outfit tracking-[-0.015em]">
                                Web Applications
                            </span>
                        </div>
                    </button>

                    {/* Highlight 3 */}
                    <button
                        id="hero-pill-3"
                        type="button"
                        onClick={() => scrollToServiceCard("service-card-custom-software")}
                        className="flex items-center gap-2.5 lg:gap-3.5 py-2 lg:py-2 lg:px-5 cursor-pointer group/pill hover:opacity-85 transition-opacity text-left"
                    >
                        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-[12px] lg:rounded-[14px] bg-white/90 border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0 shadow-[0_4px_12px_rgba(7,20,47,0.05)] group-hover/pill:scale-105 transition-transform">
                            <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <polyline points="16 18 22 12 16 6" />
                                <polyline points="8 6 2 12 8 18" />
                            </svg>
                        </div>
                        <div className="text-left leading-tight min-w-0">
                            <span className="block text-[9px] lg:text-[10px] font-bold tracking-[0.18em] text-[#075BFA] mb-0.5">03</span>
                            <span className="block font-bold text-[#07142F] text-[12.5px] sm:text-[14px] lg:text-base font-outfit tracking-[-0.015em]">
                                Custom Development
                            </span>
                        </div>
                    </button>

                    {/* Highlight 4 */}
                    <button
                        id="hero-pill-4"
                        type="button"
                        onClick={() => scrollToServiceCard("service-card-ai-development")}
                        className="flex items-center gap-2.5 lg:gap-3.5 py-2 lg:py-2 lg:px-5 cursor-pointer group/pill hover:opacity-85 transition-opacity text-left"
                    >
                        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-[12px] lg:rounded-[14px] bg-white/90 border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0 shadow-[0_4px_12px_rgba(7,20,47,0.05)] group-hover/pill:scale-105 transition-transform">
                            <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                        </div>
                        <div className="text-left leading-tight min-w-0">
                            <span className="block text-[9px] lg:text-[10px] font-bold tracking-[0.18em] text-[#075BFA] mb-0.5">04</span>
                            <span className="block font-bold text-[#07142F] text-[12.5px] sm:text-[14px] lg:text-base font-outfit tracking-[-0.015em]">
                                AI &amp; Automation
                            </span>
                        </div>
                    </button>

                    {/* Highlight 5 */}
                    <button
                        id="hero-pill-5"
                        type="button"
                        onClick={() => scrollToServiceCard("service-card-cloud-devops")}
                        className="col-span-2 lg:col-span-1 flex items-center gap-2.5 lg:gap-3.5 py-2 lg:py-2 lg:px-5 lg:last:pr-1 cursor-pointer group/pill hover:opacity-85 transition-opacity text-left"
                    >
                        <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-[12px] lg:rounded-[14px] bg-white/90 border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0 shadow-[0_4px_12px_rgba(7,20,47,0.05)] group-hover/pill:scale-105 transition-transform">
                            <svg className="w-4 h-4 lg:w-5 lg:h-5 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                            </svg>
                        </div>
                        <div className="text-left leading-tight min-w-0">
                            <span className="block text-[9px] lg:text-[10px] font-bold tracking-[0.18em] text-[#075BFA] mb-0.5">05</span>
                            <span className="block font-bold text-[#07142F] text-[12.5px] sm:text-[14px] lg:text-base font-outfit tracking-[-0.015em]">
                                Scalable IT Solutions
                            </span>
                        </div>
                    </button>
                </div>
            </motion.div>
        </section>
    );
}
