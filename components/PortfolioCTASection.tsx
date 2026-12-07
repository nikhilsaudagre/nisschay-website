"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function PortfolioCTASection() {
    return (
        <section
            id="portfolio-cta"
            aria-labelledby="portfolio-cta-heading"
            className="relative z-40 w-full py-10 sm:py-14 lg:py-16 bg-white select-none"
        >
            <div className="w-full bg-[#075BFA] text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl xl:max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Eyebrow, Display Heading, Copy & 3 Steps */}
                <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <span
                            className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.2)]"
                            aria-hidden="true"
                        />
                        <span className="h-px w-8 bg-white/45" aria-hidden="true" />
                        <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-white/95 uppercase">
                            NISSCHAY — LET&apos;S BUILD TOGETHER
                        </span>
                    </div>

                    <h2
                        id="portfolio-cta-heading"
                        className="text-3xl sm:text-4xl lg:text-[48px] font-black text-white tracking-tight leading-[1.08] font-display mb-5"
                    >
                        Have a Project in Mind?
                    </h2>

                    <p className="border-l-2 border-white/45 pl-4 sm:pl-5 text-white/90 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-xl mb-7">
                        Tell us what you want to build. We&apos;ll help you turn your idea into a simple, effective and scalable digital solution.
                    </p>

                    <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs sm:text-sm font-semibold text-white">
                        <div className="inline-flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                                01
                            </span>
                            <span>Discuss Your Requirements</span>
                        </div>
                        <div className="inline-flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                                02
                            </span>
                            <span>Get a Tailored Plan</span>
                        </div>
                        <div className="inline-flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-white">
                                03
                            </span>
                            <span>Launch with Confidence</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Action Buttons & Reassurance */}
                <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-white/20 flex flex-col items-start gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#075BFA] font-bold text-xs sm:text-sm transition-colors duration-200 cursor-pointer active:scale-[0.98]"
                        >
                            <span>Book a Free Consultation</span>
                            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>

                        <Link
                            href="/contact?type=discuss"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-white/45 font-bold text-xs sm:text-sm transition-colors duration-200 cursor-pointer active:scale-[0.98]"
                        >
                            <span>Discuss Your Idea</span>
                        </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/85 font-medium">
                        <span>No obligation</span>
                        <span className="opacity-45" aria-hidden="true">|</span>
                        <span>Expert advice</span>
                        <span className="opacity-45" aria-hidden="true">|</span>
                        <span>Solution fit for your business</span>
                    </div>
                </div>
            </div>
            </div>
        </section>
    );
}
