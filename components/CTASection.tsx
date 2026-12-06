"use client";

import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { LuCalendar, LuShieldCheck } from "react-icons/lu";

export default function CTASection() {
    return (
        <section
            id="cta"
            className="relative w-full py-10 sm:py-14 lg:py-16 bg-transparent overflow-hidden select-none"
        >
            {/* Full End-to-End Single-Colour Editorial Banner */}
            <div className="relative w-full bg-[#075BFA] py-16 sm:py-20 lg:py-24 overflow-hidden">
                {/* Subtle single-hue depth glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-32 -right-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_70%)]"
                />

                {/* Subtle architectural watermark */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-3 right-4 sm:right-10 lg:right-16"
                >
                    <span className="block text-[96px] sm:text-[150px] lg:text-[185px] leading-[0.82] font-extrabold tracking-[-0.04em] text-white/[0.08]">
                        nisschay
                    </span>
                </div>

                {/* Centered Content Container */}
                <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                    <div className="max-w-3xl">
                        {/* Signature Eyebrow */}
                        <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.2)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-white/45" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-white/95">
                                LET&apos;S BUILD TOGETHER
                            </span>
                        </div>

                        {/* Display Heading */}
                        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans tracking-[-0.03em] leading-[1.08] text-white mb-5 text-balance">
                            Build, Launch &amp; Grow{" "}
                            <br className="hidden sm:inline" />
                            Your Business Online.
                        </h2>

                        {/* Supporting Copy */}
                        <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-2xl mb-8">
                            Get expert guidance, the right technology, and a clear plan to turn your ideas into a scalable, real-world solution.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
                            <Link
                                href="/contact"
                                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white hover:bg-blue-50 text-[#075BFA] text-sm font-bold font-sans rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                            >
                                <LuCalendar className="w-4 h-4 shrink-0" />
                                <span>Free Consultation</span>
                                <FiArrowRight className="w-4 h-4 shrink-0" />
                            </Link>

                            <Link
                                href="/services"
                                className="min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold font-sans rounded-full border border-white/35 transition-all duration-200 active:scale-95"
                            >
                                Explore Our Services
                            </Link>
                        </div>

                        {/* Reassurance Line */}
                        <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-medium text-white/85">
                            <LuShieldCheck className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>No obligation</span>
                            <span className="opacity-45">·</span>
                            <span>Practical guidance</span>
                            <span className="opacity-45">·</span>
                            <span>Clear next steps</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
