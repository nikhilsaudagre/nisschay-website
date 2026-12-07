"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useReducedMotion,
} from "framer-motion";

export default function PortfolioHeroSection() {
    const heroTrackRef = useRef<HTMLDivElement>(null);
    const rawReduceMotion = useReducedMotion();
    const [hasMounted, setHasMounted] = useState(false);
    useEffect(() => {
        setHasMounted(true);
    }, []);
    const prefersReducedMotion = hasMounted && Boolean(rawReduceMotion);

    const { scrollYProgress } = useScroll({
        target: heroTrackRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 26,
        mass: 0.35,
    });

    // Stage 1: Portfolio Hero fades out completely before Stage 2 begins (wide gap prevents overlap)
    const heroContentOpacity = useTransform(smoothProgress, [0, 0.20], [1, 0]);
    const heroContentScale = useTransform(smoothProgress, [0, 0.20], [1, 0.96]);

    // Stage 2: Top & bottom white curtains part horizontally from center
    const curtainTopY = useTransform(smoothProgress, [0.22, 0.72], ["0%", "-100%"]);
    const curtainBottomY = useTransform(smoothProgress, [0.22, 0.72], ["0%", "100%"]);
    const curtainDividerOpacity = useTransform(smoothProgress, [0.20, 0.28, 0.66], [0, 1, 0]);

    // Revealed in-between editorial teaser for Selected Projects (starts strictly after Hero is 0)
    const revealedOpacity = useTransform(smoothProgress, [0.38, 0.66], [0, 1]);
    const revealedScale = useTransform(smoothProgress, [0.38, 0.72], [0.95, 1]);

    return (
        <section
            id="portfolio-hero"
            className="relative w-full bg-[var(--site-bg)] select-none"
        >
            <div ref={heroTrackRef} className="relative h-[210vh]">
                <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                    {/* ====================================================
                        UNDERLYING LAYER (REVEALED BETWEEN PARTING CURTAINS)
                    ==================================================== */}
                    <motion.div
                        style={
                            prefersReducedMotion
                                ? { display: "none" }
                                : {
                                      opacity: revealedOpacity,
                                      scale: revealedScale,
                                      willChange: "transform, opacity",
                                  }
                        }
                        className="relative z-0 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
                            <div className="lg:col-span-7">
                                <div className="inline-flex items-center gap-3 mb-5">
                                    <span
                                        className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                        aria-hidden="true"
                                    />
                                    <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                                    <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                                        SELECTED PROJECTS
                                    </span>
                                </div>

                                <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08]">
                                    Software built to
                                    <br />
                                    power your business.
                                </h2>
                            </div>

                            <div className="lg:col-span-5">
                                <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed">
                                    Explore selected healthcare, education, and AI automation systems designed and delivered to solve real operational bottlenecks.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* ====================================================
                        TOP & BOTTOM CURTAIN PANELS (PART FROM CENTER)
                    ==================================================== */}
                    {!prefersReducedMotion && (
                        <>
                            <motion.div
                                aria-hidden="true"
                                style={{ y: curtainTopY, willChange: "transform" }}
                                className="pointer-events-none absolute top-0 left-0 right-0 h-1/2 bg-[var(--site-bg)] z-10"
                            />
                            <motion.div
                                aria-hidden="true"
                                style={{ y: curtainBottomY, willChange: "transform" }}
                                className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/2 bg-[var(--site-bg)] z-10"
                            />
                            <motion.div
                                aria-hidden="true"
                                style={{ opacity: curtainDividerOpacity }}
                                className="pointer-events-none absolute top-1/2 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#075BFA]/45 to-transparent z-20"
                            />
                        </>
                    )}

                    {/* ====================================================
                        STAGE 1 HERO FOREGROUND (SITS OVER CURTAINS AT TOP)
                    ==================================================== */}
                    <motion.div
                        style={
                            prefersReducedMotion
                                ? { opacity: 1, transform: "none" }
                                : {
                                      opacity: heroContentOpacity,
                                      scale: heroContentScale,
                                      willChange: "transform, opacity",
                                  }
                        }
                        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center pt-20 sm:pt-24 px-5 sm:px-8"
                    >
                        {/* Subtle Giant Fading-Blue Background Wordmark */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[48%] w-full text-center z-0"
                        >
                            <span className="block text-[88px] xs:text-[110px] sm:text-[165px] lg:text-[225px] leading-[0.85] font-black tracking-[-0.05em] bg-gradient-to-b from-[#0047E8]/[0.06] to-transparent bg-clip-text text-transparent">
                                PORTFOLIO
                            </span>
                        </div>

                        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
                            <div className="inline-flex items-center gap-3 mb-6">
                                <span
                                    className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                    aria-hidden="true"
                                />
                                <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                                    OUR PORTFOLIO
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold font-sans text-[#0047E8] tracking-[-0.035em] leading-[1.06] mb-6 text-balance">
                                Built with purpose.
                                <br />
                                Designed for growth.
                            </h1>

                            <p className="text-slate-600 font-sans text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl mb-9">
                                Explore selected websites, custom applications and intelligent automation systems designed and engineered to solve real operational challenges.
                            </p>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full max-w-[320px] sm:max-w-none sm:w-auto">
                                <Link
                                    href="#selected-work"
                                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group"
                                >
                                    <span>Explore Projects</span>
                                    <span
                                        aria-hidden="true"
                                        className="inline-block transition-transform duration-200 group-hover:translate-y-1"
                                    >
                                        ↓
                                    </span>
                                </Link>

                                <Link
                                    href="#process"
                                    className="min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#07142F] text-sm font-semibold border border-slate-200 transition-all duration-200 active:scale-95"
                                >
                                    <span>Our Process</span>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
