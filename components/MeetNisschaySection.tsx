"use client";
import React from "react";
import Link from "next/link";
import { FiArrowRight, FiCode, FiUsers, FiTrendingUp } from "react-icons/fi";

export default function MeetNisschaySection() {
    const cards = [
        {
            number: "01",
            title: "Build with care",
            description: "We create reliable solutions that are easy to use and built to last.",
            icon: FiCode,
        },
        {
            number: "02",
            title: "Work closely with you",
            description: "You speak directly with the people building your project. No unnecessary middlemen.",
            icon: FiUsers,
        },
        {
            number: "03",
            title: "Focus on what matters",
            description: "We solve real problems and help your business move forward.",
            icon: FiTrendingUp,
        },
    ];

    return (
        <section
            id="meet-nisschay"
            className="relative w-full overflow-x-clip bg-transparent py-16 sm:py-20 lg:py-24"
        >
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
                {/* ========================================================
                    2-COLUMN HERO-MATCHED EDITORIAL HEADER
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                INSIDE NISSCHAY
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                            A small studio that<br className="hidden sm:inline" /> builds with purpose.
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                            We build websites and software, use AI to make work easier, and help businesses grow online. We listen to your needs, find the right solution and make sure it works in everyday business.
                        </p>
                    </div>
                </div>

                {/* ========================================================
                    ARCHITECTURAL STUDIO PANEL ("HOW WE WORK")
                ======================================================== */}
                <div className="rounded-[28px] sm:rounded-[32px] border border-[#075BFA]/15 bg-gradient-to-br from-white via-[#F8FBFF] to-[#EFF6FF] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(7,20,47,0.05)]">
                    {/* Top Row: How we work + Explore About Us */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-9 border-b border-slate-200/90">
                        <div className="max-w-2xl space-y-2.5">
                            <span className="block text-[11px] font-bold tracking-[0.2em] uppercase text-[#075BFA]">
                                HOW WE WORK
                            </span>
                            <p className="text-slate-700 text-lg sm:text-xl font-medium leading-relaxed">
                                We believe good work starts with understanding people. We keep things clear, work closely with our clients and focus on solutions that make a real difference.
                            </p>
                        </div>

                        <Link
                            href="/about"
                            className="group self-start lg:self-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#075BFA] hover:bg-[#0047E8] text-white text-sm font-bold font-sans rounded-full transition-all duration-200 shadow-[0_10px_24px_rgba(7,91,250,0.22)] hover:-translate-y-0.5 active:scale-95 shrink-0"
                        >
                            <span>Explore About Us</span>
                            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    {/* 3 Architectural Pillars with Vertical Partitions */}
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90 pt-8 sm:pt-9">
                        {cards.map((card, idx) => {
                            const IconComponent = card.icon;
                            return (
                                <div
                                    key={card.number}
                                    className={`py-6 md:py-0 ${
                                        idx === 0
                                            ? "md:pr-8"
                                            : idx === 1
                                              ? "md:px-8"
                                              : "md:pl-8"
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-5">
                                        <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#075BFA]/15 flex items-center justify-center text-[#075BFA] shrink-0">
                                            <IconComponent className="w-[18px] h-[18px]" strokeWidth={2.1} />
                                        </span>
                                        <span className="text-xs font-bold tracking-[0.18em] text-[#075BFA]">
                                            {card.number}
                                        </span>
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold font-sans tracking-[-0.02em] text-[#07142F] mb-2">
                                        {card.title}
                                    </h3>

                                    <p className="text-[15px] text-slate-600 leading-relaxed">
                                        {card.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    {/* Closing Statement Bar */}
                    <div className="mt-8 sm:mt-9 pt-6 border-t border-slate-200/90 flex items-center gap-3.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shrink-0" aria-hidden="true" />
                        <p className="text-sm sm:text-base font-semibold text-[#07142F]">
                            At Nisschay, we keep technology simple, useful and built for real people.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
