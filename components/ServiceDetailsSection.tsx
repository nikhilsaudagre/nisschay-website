"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Handshake, Target, Layers, Headset, TrendingUp } from "lucide-react";

interface TimelineNode {
    id: string;
    number: string;
    title: string;
    icon: React.ReactNode;
}

const timelineData: TimelineNode[] = [
    {
        id: "business-focused",
        number: "01",
        title: "Business-Focused Approach",
        icon: <Handshake className="w-5 h-5 text-[#075BFA] stroke-[2.1]" />,
    },
    {
        id: "solutions-built",
        number: "02",
        title: "Solutions Built Around Your Needs",
        icon: <Target className="w-5 h-5 text-[#075BFA] stroke-[2.1]" />,
    },
    {
        id: "simple-practical",
        number: "03",
        title: "Simple & Practical Technology",
        icon: <Layers className="w-5 h-5 text-[#075BFA] stroke-[2.1]" />,
    },
    {
        id: "long-term-support",
        number: "04",
        title: "Long-Term Support",
        icon: <Headset className="w-5 h-5 text-[#075BFA] stroke-[2.1]" />,
    },
    {
        id: "partner-growth",
        number: "05",
        title: "A Partner for Growth",
        icon: <TrendingUp className="w-5 h-5 text-[#075BFA] stroke-[2.1]" />,
    },
];

export default function ServiceDetailsSection() {
    const shouldReduceMotion = Boolean(useReducedMotion());

    return (
        <section
            id="why-choose-nisschay"
            aria-label="Why Choose Nisschay"
            className="w-full pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 lg:pb-14 relative overflow-x-clip bg-transparent"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                {/* ========================================================
                    2-COLUMN EDITORIAL HEADER
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 sm:mb-16">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                WHY CHOOSE NISSCHAY
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                            A Reliable Technology Partner for Your Business
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                            We combine business understanding, the right technology and long-term support to build digital solutions that help your business grow.
                        </p>
                    </div>
                </div>

                {/* ========================================================
                    DESKTOP (lg+): DOTTED CONNECTING LINE + COMPLETING DOT ANIMATION
                ======================================================== */}
                <div className="hidden lg:block relative pt-4">
                    {/* Base Subtle Grey Dotted Track Between Nodes 01 -> 05 */}
                    <div
                        aria-hidden="true"
                        className="absolute top-[22px] left-[14px] right-[18.5%] border-t-2 border-dotted border-slate-300/80 pointer-events-none z-0"
                    />

                    {/* Active Completing Blue Dotted Line (Draws from 01 -> 05) */}
                    <motion.div
                        aria-hidden="true"
                        initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "left center" }}
                        className="absolute top-[22px] left-[14px] right-[18.5%] border-t-2 border-dotted border-[#075BFA] pointer-events-none z-[1]"
                    />

                    {/* Travelling Pulse Dot Moving Along the Track (01 -> 05) */}
                    {!shouldReduceMotion && (
                        <motion.span
                            aria-hidden="true"
                            initial={{ left: "14px", opacity: 1, scale: 1 }}
                            whileInView={{ left: "81.5%", opacity: [1, 1, 1, 0], scale: [1, 1.15, 1, 0.6] }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-[17px] w-3 h-3 rounded-full bg-[#075BFA] shadow-[0_0_12px_rgba(7,91,250,0.65)] pointer-events-none z-20"
                        />
                    )}

                    <div className="relative z-10 grid grid-cols-5 gap-6">
                        {timelineData.map((node, index) => {
                            const nodeDelay = shouldReduceMotion ? 0 : index * 0.38;
                            return (
                                <motion.div
                                    key={node.id}
                                    initial={
                                        shouldReduceMotion
                                            ? { opacity: 1, y: 0 }
                                            : { opacity: 0, y: 14 }
                                    }
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{
                                        duration: 0.42,
                                        delay: nodeDelay,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="flex flex-col items-start pr-4"
                                >
                                    {/* Completing Dot Node on the Dotted Line (No Number) */}
                                    <div className="flex items-center mb-7 bg-[var(--site-bg)] pr-3">
                                        <motion.span
                                            initial={
                                                shouldReduceMotion
                                                    ? { backgroundColor: "#075BFA", scale: 1 }
                                                    : { backgroundColor: "#CBD5E1", scale: 0.85 }
                                            }
                                            whileInView={{
                                                backgroundColor: "#075BFA",
                                                scale: [0.85, 1.3, 1],
                                            }}
                                            viewport={{ once: true, amount: 0.25 }}
                                            transition={{
                                                duration: 0.42,
                                                delay: nodeDelay,
                                                ease: "easeOut",
                                            }}
                                            className="w-3.5 h-3.5 rounded-full ring-4 ring-[#EFF6FF] shrink-0"
                                        />
                                    </div>

                                    {/* Icon Tile + Title */}
                                    <div className="w-12 h-12 rounded-[14px] bg-[#EFF6FF] border border-[#075BFA]/15 flex items-center justify-center mb-5">
                                        {node.icon}
                                    </div>

                                    <h3 className="text-lg font-bold font-sans tracking-[-0.02em] text-[#07142F] leading-snug">
                                        {node.title}
                                    </h3>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* ========================================================
                    MOBILE & TABLET (< lg): VERTICAL DOTTED LINE + SEQUENTIAL REVEAL
                ======================================================== */}
                <div className="block lg:hidden relative pl-8 space-y-8">
                    {/* Vertical Dotted Connecting Line */}
                    <div
                        aria-hidden="true"
                        className="absolute top-3 bottom-3 left-[6px] border-l-2 border-dotted border-[#075BFA]/45"
                    />

                    {timelineData.map((node, index) => (
                        <motion.div
                            key={`m-${node.id}`}
                            initial={
                                shouldReduceMotion
                                    ? { opacity: 1, x: 0 }
                                    : { opacity: 0, x: -12 }
                            }
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.4,
                                delay: shouldReduceMotion ? 0 : index * 0.12,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative flex items-center gap-4"
                        >
                            {/* Dot Node on Vertical Dotted Line */}
                            <span
                                aria-hidden="true"
                                className="absolute -left-8 w-3.5 h-3.5 rounded-full bg-[#075BFA] ring-4 ring-[#EFF6FF]"
                            />

                            <div className="w-11 h-11 rounded-[12px] bg-[#EFF6FF] border border-[#075BFA]/15 flex items-center justify-center shrink-0">
                                {node.icon}
                            </div>

                            <div>
                                <h3 className="text-base sm:text-lg font-bold font-sans text-[#07142F] leading-snug">
                                    {node.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
