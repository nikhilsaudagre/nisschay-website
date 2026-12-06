"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useTransform,
    useMotionValueEvent,
    useReducedMotion,
} from "framer-motion";

interface SolutionSlide {
    id: string;
    numberBadge: string;
    title: string;
    description: string;
    ctaText: string;
    ctaHref: string;
    imageSrc: string;
    imageAlt: string;
}

const solutionsData: SolutionSlide[] = [
    {
        id: "business-websites",
        numberBadge: "01 / 06",
        title: "Business Websites",
        description:
            "Professional, SEO-friendly websites to build your brand and reach more customers online.",
        ctaText: "Build a Website",
        ctaHref: "/contact?service=web-dev",
        imageSrc: "/images/services/solutions/business-websites.webp",
        imageAlt:
            "Minimal 3D clay laptop displaying a modern business website with abstract UI and potted plant",
    },
    {
        id: "management-systems",
        numberBadge: "02 / 06",
        title: "Management Systems",
        description:
            "Manage customers, bookings, billing and daily operations with software built around your business.",
        ctaText: "Build a Management System",
        ctaHref: "/contact?service=custom-software",
        imageSrc: "/images/services/solutions/management-systems.webp",
        imageAlt:
            "Minimal 3D clay dashboard interface showing business metrics, bar charts and management tools",
    },
    {
        id: "ecommerce-platforms",
        numberBadge: "03 / 06",
        title: "E-commerce Platforms",
        description:
            "Sell products online, manage orders and create a better shopping experience for your customers.",
        ctaText: "Build an Online Store",
        ctaHref: "/contact?service=ecommerce",
        imageSrc: "/images/services/solutions/ecommerce-platforms.webp",
        imageAlt:
            "Minimal 3D clay online shopping interface with shopping cart and parcel delivery boxes",
    },
    {
        id: "ai-assistants",
        numberBadge: "04 / 06",
        title: "AI Assistants & Chatbots",
        description:
            "Use AI-powered assistants to answer questions, support customers and make information easier to access.",
        ctaText: "Explore AI Solutions",
        ctaHref: "/contact?service=ai-automation",
        imageSrc: "/images/services/solutions/ai-assistants.webp",
        imageAlt:
            "Minimal 3D clay AI assistant interface with glowing conversational chat bubbles and orb",
    },
    {
        id: "workflow-automation",
        numberBadge: "05 / 06",
        title: "Workflow Automation",
        description:
            "Automate repetitive tasks, connect business tools and reduce manual work across your business.",
        ctaText: "Automate Your Workflow",
        ctaHref: "/contact?service=automation",
        imageSrc: "/images/services/solutions/workflow-automation.webp",
        imageAlt:
            "Minimal 3D clay connected workflow automation nodes and visual pipeline pathways",
    },
    {
        id: "custom-applications",
        numberBadge: "06 / 06",
        title: "Custom Applications",
        description:
            "Build custom web applications that match your business processes and specific requirements.",
        ctaText: "Build a Custom Application",
        ctaHref: "/contact?service=custom-app",
        imageSrc: "/images/services/solutions/custom-applications.webp",
        imageAlt:
            "Minimal 3D clay layered custom application windows and modular interface components",
    },
];

export default function WhatWeCanBuildSection() {
    const desktopTrackRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = Boolean(useReducedMotion());
    const [activeIndex, setActiveIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: desktopTrackRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.35,
    });

    // Gentle continuous image zoom while scrolling through pinned slides
    const imageZoom = useTransform(smoothProgress, [0, 1], [1.05, 1.15]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // Evenly pace all 6 slides across the full pinned scroll [0 .. 1]
        const clamped = Math.max(0, Math.min(0.999, latest));
        const nextIdx = Math.floor(clamped * solutionsData.length);
        if (nextIdx !== activeIndex) {
            setActiveIndex(nextIdx);
        }
    });

    const currentSlide = solutionsData[activeIndex];

    return (
        <section
            id="what-we-can-build"
            aria-label="What We Can Build"
            className="relative z-20 w-full bg-[var(--site-bg)] rounded-t-[32px] sm:rounded-t-[40px] shadow-[0_-20px_60px_rgba(7,20,47,0.06)] overflow-x-clip"
        >
            {/* ============================================================
                DESKTOP VIEW (lg+): Scroll-Pinned Zoom + Image Change
                (No sidebar, no arrow toggles; 480vh gives ~80vh per slide)
            ============================================================ */}
            <div ref={desktopTrackRef} className="hidden lg:block relative h-[480vh]">
                <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0.4, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full max-w-7xl mx-auto px-8 lg:px-12 grid grid-cols-12 gap-12 xl:gap-16 items-center"
                    >
                        {/* Left Column: Active Slide Copy & Scroll Progress */}
                        <div className="col-span-5 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-3 mb-5">
                                <span
                                    className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                    aria-hidden="true"
                                />
                                <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                                    WHAT WE CAN BUILD · {currentSlide.numberBadge}
                                </span>
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlide.id}
                                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <h2 className="text-4xl xl:text-[54px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.06] mb-5">
                                        {currentSlide.title}
                                    </h2>

                                    <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-lg leading-relaxed max-w-lg mb-8">
                                        {currentSlide.description}
                                    </p>

                                    <div className="mb-10">
                                        <Link
                                            href={currentSlide.ctaHref}
                                            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 group"
                                        >
                                            <span>{currentSlide.ctaText}</span>
                                            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Clean 6-Segment Scroll Progress Indicator */}
                            <div className="grid grid-cols-6 gap-2 max-w-[340px]" aria-hidden="true">
                                {solutionsData.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className={`h-1 rounded-full transition-colors duration-300 ${
                                            idx === activeIndex
                                                ? "bg-[#075BFA]"
                                                : idx < activeIndex
                                                  ? "bg-[#075BFA]/35"
                                                  : "bg-slate-200"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Large Zoomed-In 3D Showcase Image */}
                        <div className="col-span-7">
                            <div className="relative rounded-[32px] border border-[#075BFA]/15 bg-gradient-to-br from-[#EFF6FF] via-[#F8FBFF] to-white h-[480px] xl:h-[520px] overflow-hidden shadow-[0_24px_60px_rgba(7,20,47,0.07)]">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentSlide.id}
                                        initial={
                                            shouldReduceMotion
                                                ? false
                                                : { opacity: 0, scale: 1.08 }
                                        }
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={
                                            shouldReduceMotion
                                                ? undefined
                                                : { opacity: 0, scale: 0.98 }
                                        }
                                        transition={{
                                            duration: 0.38,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="relative w-full h-full"
                                    >
                                        <motion.div
                                            style={
                                                shouldReduceMotion
                                                    ? undefined
                                                    : { scale: imageZoom, willChange: "transform" }
                                            }
                                            className="relative w-full h-full"
                                        >
                                            <Image
                                                src={currentSlide.imageSrc}
                                                alt={currentSlide.imageAlt}
                                                fill
                                                sizes="(max-width: 1280px) 55vw, 720px"
                                                className="object-cover object-center mix-blend-multiply pointer-events-none"
                                                priority
                                            />
                                        </motion.div>
                                    </motion.div>
                                </AnimatePresence>

                                <div className="pointer-events-none absolute bottom-5 left-6 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#075BFA]/15 text-[11px] font-bold tracking-[0.16em] uppercase text-[#075BFA] shadow-xs">
                                    SCROLL TO EXPLORE · {currentSlide.numberBadge}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* ============================================================
                MOBILE & TABLET VIEW (< lg): Direct Stacked Zoom Cards
            ============================================================ */}
            <div className="block lg:hidden py-14 sm:py-18 px-5 sm:px-8">
                <div className="max-w-2xl mx-auto">
                    <div className="mb-10">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                                WHAT WE CAN BUILD
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] mb-4">
                            Digital Solutions for Your Business
                        </h2>

                        <p className="border-l-2 border-[#075BFA] pl-4 text-slate-600 text-base leading-relaxed">
                            From websites and custom software to AI automation, we build practical solutions that make your work easier and help your business grow.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {solutionsData.map((item) => (
                            <div
                                key={`m-${item.id}`}
                                className="rounded-[24px] border border-slate-200 bg-white overflow-hidden shadow-[0_8px_24px_rgba(7,20,47,0.04)] flex flex-col justify-between"
                            >
                                <div>
                                    <div className="relative w-full h-44 bg-gradient-to-b from-[#EFF6FF] to-white overflow-hidden">
                                        <Image
                                            src={item.imageSrc}
                                            alt={item.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover object-center scale-105 mix-blend-multiply pointer-events-none"
                                        />
                                        <span className="absolute top-3.5 left-4 px-2.5 py-1 rounded-full bg-white/95 border border-[#075BFA]/15 text-[10px] font-bold tracking-[0.14em] text-[#075BFA]">
                                            {item.numberBadge}
                                        </span>
                                    </div>
                                    <div className="px-6 pt-3 pb-4">
                                        <h3 className="text-lg font-bold font-sans text-[#07142F] mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="mx-6 mb-5 pt-3.5 border-t border-slate-100">
                                    <Link
                                        href={item.ctaHref}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#075BFA] hover:text-[#0047E8] transition-colors"
                                    >
                                        <span>{item.ctaText}</span>
                                        <FiArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
