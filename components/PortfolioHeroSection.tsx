"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { Caveat } from "next/font/google";

const caveat = Caveat({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

/**
 * Photorealistic Kraft Masking Tape
 * Modeled after physical 3M kraft paper tape:
 * - Natural soft contact shadow underneath
 * - Translucent amber-kraft body with subtle diagonal reflection sheen
 * - Organic fibrous torn edges on left and right
 * - Subtle crepe paper micro-texture
 */
function RealisticKraftTape({ className = "", angle = -0.5 }: { className?: string; angle?: number }) {
    return (
        <div 
            className={`absolute -top-2.5 sm:-top-3 left-1/2 -translate-x-1/2 w-22 sm:w-26 h-5.5 sm:h-6 pointer-events-none z-30 ${className}`}
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
            aria-hidden="true"
        >
            {/* Natural soft contact shadow underneath tape */}
            <div 
                className="absolute inset-x-2 bottom-0 h-2 bg-amber-950/20 blur-[2px] rounded-full" 
            />
            
            {/* Kraft Tape body with realistic torn serrated ends and crepe texture */}
            <div 
                className="w-full h-full border-t border-white/60 border-b border-[#c2af8a]/50 shadow-[0_1px_3px_rgba(7,20,47,0.08)] backdrop-blur-[0.5px]"
                style={{
                    clipPath: "polygon(0% 14%, 1.2% 4%, 2.2% 16%, 1.4% 2%, 3% 0%, 97% 0%, 98.6% 6%, 99.4% 2%, 100% 14%, 98.8% 36%, 100% 50%, 98.6% 72%, 100% 88%, 98.4% 98%, 97% 100%, 3% 100%, 1.6% 92%, 0% 96%, 1.2% 78%, 0% 58%, 1.4% 38%, 0% 14%)",
                    background: `
                        linear-gradient(116deg, transparent 40%, rgba(255,255,255,0.45) 46%, rgba(200,180,140,0.25) 48%, transparent 54%),
                        linear-gradient(108deg, rgba(235, 220, 192, 0.82) 0%, rgba(246, 237, 218, 0.90) 22%, rgba(230, 212, 180, 0.78) 52%, rgba(242, 230, 206, 0.88) 100%)
                    `,
                    backgroundColor: "rgba(238, 224, 196, 0.82)",
                }}
            >
                {/* Micro crepe stripes */}
                <div 
                    className="w-full h-full opacity-20"
                    style={{
                        backgroundImage: "repeating-linear-gradient(90deg, rgba(160,130,80,0.3) 0px, rgba(160,130,80,0.3) 1px, transparent 1px, transparent 4px)",
                    }}
                />
            </div>
        </div>
    );
}

export default function PortfolioHeroSection() {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section
            id="portfolio-hero"
            className="relative w-full overflow-hidden bg-[var(--site-bg)] pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-14 sm:pb-16 lg:pb-20 text-[#07142F] select-none"
        >
            {/* Ambient Cool Blue Radial Glow matching main site identity */}
            <div
                className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[450px] rounded-full bg-gradient-to-b from-[#EBF2FE]/80 via-[#DBEAFE]/30 to-transparent blur-3xl pointer-events-none -z-10"
                aria-hidden="true"
            />

            {/* Subtle Top-Left Ambient Accent */}
            <div
                className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-100/40 blur-3xl pointer-events-none -z-10"
                aria-hidden="true"
            />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-4 xs:px-5 sm:px-8 md:px-10 lg:px-12 flex flex-col items-center text-center">

                {/* ========================================================
                    1. TOP EYEBROW: Pinned Paper Card with Realistic Kraft Tape
                    Clean, tactile, physical craft look without cartoon doodle rays
                ======================================================== */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative inline-flex items-center justify-center mb-5 sm:mb-6 mt-2"
                >
                    {/* Tactile Paper Note Card */}
                    <div className="relative px-5 pt-3.5 pb-2 sm:px-6 sm:pt-4 sm:pb-2.5 bg-white border border-slate-200/90 rounded-[4px] shadow-[0_2px_8px_rgba(7,20,47,0.06),0_1px_2px_rgba(7,20,47,0.04)] transform -rotate-[0.5deg]">
                        {/* Realistic Kraft Masking Tape physically pinned across the top edge */}
                        <RealisticKraftTape angle={-0.6} />

                        <div className="flex items-center gap-2">
                            {/* 4-point sparkle star matching visual reference */}
                            <svg 
                                className="w-3.5 h-3.5 text-[#075BFA] fill-[#075BFA] shrink-0" 
                                viewBox="0 0 24 24" 
                                aria-hidden="true"
                            >
                                <path d="M12 0L14.7 9.3L24 12L14.7 14.7L12 24L9.3 14.7L0 12L9.3 9.3L12 0Z" />
                            </svg>
                            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#07142F]">
                                OUR PORTFOLIO
                            </span>
                        </div>
                    </div>
                </motion.div>

                {/* ========================================================
                    2. MAIN HEADLINE: Exact Typography & Scale from Homepage
                    "Websites & software built for real results."
                ======================================================== */}
                <motion.h1
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
                    className="font-display font-black tracking-tight text-center text-[24px] xs:text-[27px] sm:text-[40px] md:text-[48px] lg:text-[58px] leading-[1.14] sm:leading-[1.11] max-w-[920px] mx-auto mb-3 sm:mb-4 text-[#07142F]"
                >
                    <span className="block sm:inline">Websites &amp; software </span>
                    <span className="relative inline-block text-[#075BFA] whitespace-nowrap">
                        built for real results.
                        {/* Inverted upward arch stroke matching Nisschay brand language */}
                        <svg 
                            className="absolute -bottom-1.5 sm:-bottom-2 md:-bottom-2.5 left-1/2 -translate-x-1/2 w-[105%] h-[8px] sm:h-[10px] text-[#075BFA] pointer-events-none" 
                            viewBox="0 0 240 12" 
                            fill="none" 
                            preserveAspectRatio="none"
                            aria-hidden="true"
                        >
                            <path 
                                d="M2 10C65 2 175 2 238 10" 
                                stroke="currentColor" 
                                strokeWidth="3.4" 
                                strokeLinecap="round" 
                            />
                        </svg>
                    </span>
                </motion.h1>

                {/* Subline featuring handcrafted Caveat script */}
                <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                    className={`${caveat.className} text-xl sm:text-2xl md:text-[26px] font-bold text-[#075BFA] mb-4 sm:mb-5 leading-tight`}
                >
                    Built with purpose. Designed for growth.
                </motion.p>

                {/* ========================================================
                    3. SUPPORTING COPY: Matching Homepage Hero Text Styling
                ======================================================== */}
                <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    className="text-slate-600 font-sans text-center text-[14px] xs:text-[14.5px] sm:text-[15.5px] md:text-[16.5px] lg:text-[17.5px] leading-relaxed sm:leading-[1.62] max-w-[670px] mx-auto mb-7 sm:mb-8"
                >
                    Explore selected websites, custom applications and intelligent automation systems designed and engineered to solve real operational challenges.
                </motion.p>

                {/* ========================================================
                    4. CTA BUTTONS: Identical to Homepage CTA Sizing & Styling
                ======================================================== */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 w-full max-w-[320px] sm:max-w-none sm:w-auto"
                >
                    {/* Primary CTA */}
                    <Link
                        href="#selected-work"
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 bg-[#075BFA] hover:bg-[#004cdb] text-white text-sm sm:text-[15px] font-semibold font-outfit rounded-full shadow-[0_4px_14px_rgba(7,91,250,0.28)] hover:shadow-[0_8px_24px_rgba(7,91,250,0.36)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#075BFA] cursor-pointer"
                    >
                        <span>Explore Projects</span>
                        <FiArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </Link>

                    {/* Secondary CTA */}
                    <Link
                        href="#process"
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center px-6 sm:px-7 py-3 bg-white hover:bg-[#F3F7FE] text-[#07142F] hover:text-[#075BFA] text-sm sm:text-[15px] font-semibold font-outfit rounded-full border border-slate-200/90 hover:border-[#93C5FD] shadow-[0_1px_4px_rgba(7,20,47,0.04)] hover:shadow-[0_4px_14px_rgba(7,91,250,0.12)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#075BFA] cursor-pointer"
                    >
                        <span>Our Process</span>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
