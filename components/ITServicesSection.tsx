"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

interface ServiceItem {
    id: string;
    slug?: string;
    shortTitle: string;
    title: string;
    desc: string;
    seoPhrase: string;
    href: string;
    exploreLabel: string;
    image: string;
    desktopHeightClass: string;
}

const servicesData: ServiceItem[] = [
    {
        id: "01",
        slug: "web-saas",
        shortTitle: "Website & Web Apps",
        title: "Website & Web Application Development",
        desc: "We build professional websites and web applications that help your business reach customers, share information and manage online services.",
        seoPhrase: "Website Development Services",
        href: "/services?service=web-saas#what-we-can-build",
        exploreLabel: "Build Your Digital Presence",
        image: "/images/services/solutions/business-websites.webp",
        desktopHeightClass: "h-[220px] lg:h-[220px]",
    },
    {
        id: "02",
        slug: "custom-software",
        shortTitle: "Custom Software",
        title: "Custom Software Development",
        desc: "We develop software based on your business needs, from management systems and customer portals to tools that simplify daily work.",
        seoPhrase: "Custom Software Development",
        href: "/services?service=custom-software#what-we-can-build",
        exploreLabel: "Explore Software Solutions",
        image: "/images/services/solutions/management-systems.webp",
        desktopHeightClass: "h-[220px] lg:h-[285px]",
    },
    {
        id: "03",
        slug: "ai-automation",
        shortTitle: "AI & Automation",
        title: "AI & Business Automation",
        desc: "We use AI and automation to reduce repetitive work, connect business tools and make everyday tasks easier.",
        seoPhrase: "AI Automation Services",
        href: "/services?service=ai-automation#what-we-can-build",
        exploreLabel: "Explore AI Workflows",
        image: "/images/services/solutions/ai-assistants.webp",
        desktopHeightClass: "h-[220px] lg:h-[365px]",
    },
    {
        id: "04",
        slug: "cloud-devops",
        shortTitle: "Cloud & DevOps",
        title: "Cloud & DevOps Solutions",
        desc: "We help deploy, host and manage applications with reliable cloud infrastructure and smooth development workflows.",
        seoPhrase: "Cloud and DevOps Services",
        href: "/services?service=cloud-devops#what-we-can-build",
        exploreLabel: "Explore Cloud Architecture",
        image: "/images/services/solutions/workflow-automation.webp",
        desktopHeightClass: "h-[220px] lg:h-[285px]",
    },
    {
        id: "05",
        slug: "managed-it",
        shortTitle: "Managed IT",
        title: "Managed IT Services",
        desc: "We provide ongoing technical support, maintenance and improvements to help keep your business systems running.",
        seoPhrase: "Managed IT Services",
        href: "/contact",
        exploreLabel: "Contact Support Team",
        image: "/images/services/solutions/custom-applications.webp",
        desktopHeightClass: "h-[220px] lg:h-[220px]",
    },
];

export default function ITServicesSection() {
    // Starts closed (all 5 artwork cards visible); smoothly opens on hover and closes on leave
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const handleServiceSelect = (slug?: string) => {
        if (typeof window !== "undefined" && slug) {
            const event = new CustomEvent("nisschay-select-service", { detail: slug });
            window.dispatchEvent(event);
        }
    };

    return (
        <section
            id="it-services"
            className="relative w-full overflow-x-clip bg-transparent text-[#07142F] pt-4 sm:pt-6 lg:pt-8 pb-16 sm:pb-24 lg:pb-28"
        >
            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
                {/* ========================================================
                    HERO SECTION: ABOUT-MATCHED EDITORIAL HERO
                ======================================================== */}
                <div className="relative flex flex-col items-center justify-center text-center min-h-[76vh] py-12 sm:py-16 mb-14 sm:mb-20 border-b border-slate-200/80 overflow-hidden">
                    {/* Subtle Giant Fading-Blue Background Wordmark */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[52%] w-full text-center z-0"
                    >
                        <span className="block text-[96px] xs:text-[120px] sm:text-[170px] lg:text-[230px] leading-[0.85] font-black tracking-[-0.05em] bg-gradient-to-b from-[#0047E8]/[0.06] to-transparent bg-clip-text text-transparent">
                            SERVICES
                        </span>
                    </div>

                    <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                        {/* Signature Eyebrow */}
                        <div className="inline-flex items-center gap-3 mb-6">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                IT SERVICES
                            </span>
                        </div>

                        {/* Display Headline */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-bold font-sans text-[#0047E8] tracking-[-0.035em] leading-[1.06] mb-6 text-balance">
                            Technology Solutions That Help Your Business Grow.
                        </h1>

                        {/* Description */}
                        <p className="text-base sm:text-lg lg:text-xl text-slate-600 font-sans leading-relaxed max-w-2xl mb-9">
                            We build reliable websites, custom software, AI-powered workflows and cloud solutions that help businesses work smarter.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full max-w-[320px] sm:max-w-none sm:w-auto">
                            <Link
                                href="/contact"
                                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white font-bold text-sm hover:-translate-y-0.5 active:scale-95 transition-all duration-200 group"
                            >
                                <span>Start a Project</span>
                                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="#our-it-services"
                                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#07142F] font-semibold text-sm border border-slate-200 transition-all duration-200 active:scale-95 group"
                            >
                                <span>Explore All Services</span>
                                <span
                                    aria-hidden="true"
                                    className="inline-block text-[#075BFA] transition-transform duration-200 group-hover:translate-y-1"
                                >
                                    ↓
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* ========================================================
                    CORE SERVICES: 5-COLUMN STEPPED ARCH + SMOOTH HOVER REVEAL
                ======================================================== */}
                <div id="our-it-services" className="w-full pt-6 sm:pt-10 scroll-mt-28">
                    {/* 2-Column Editorial Header */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 sm:mb-14">
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-3 mb-5">
                                <span
                                    className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                    aria-hidden="true"
                                />
                                <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                    OUR CORE SERVICES
                                </span>
                            </div>

                            <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.08] text-balance">
                                Technology Services Built Around Your Business
                            </h2>
                        </div>

                        <div className="lg:col-span-5">
                            <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                                From websites and custom software to AI automation and cloud solutions, we help businesses choose and build the right technology for their needs.
                            </p>
                        </div>
                    </div>

                    {/* MOBILE & TABLET VIEW (< lg): Direct Visible Content Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
                        {servicesData.map((service) => (
                            <div
                                key={`mobile-${service.id}`}
                                className="rounded-[24px] border border-slate-200 bg-white overflow-hidden shadow-[0_8px_24px_rgba(7,20,47,0.04)] flex flex-col justify-between"
                            >
                                <div>
                                    <div className="relative w-full h-44 bg-gradient-to-b from-[#EFF6FF] to-white overflow-hidden">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover object-center mix-blend-multiply opacity-95 pointer-events-none"
                                        />
                                        <span className="absolute top-3.5 left-4 px-2.5 py-1 rounded-full bg-white/95 border border-[#075BFA]/15 text-[10px] font-bold tracking-[0.16em] text-[#075BFA]">
                                            {service.id}
                                        </span>
                                    </div>
                                    <div className="px-6 pt-3 pb-4">
                                        <h3 className="text-lg font-bold font-sans text-[#07142F] leading-snug mb-2">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>
                                <div className="mx-6 mb-5 pt-3.5 border-t border-slate-100">
                                    <Link
                                        href={service.href}
                                        onClick={() => handleServiceSelect(service.slug)}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#075BFA] hover:text-[#0047E8] transition-colors"
                                    >
                                        <span>{service.exploreLabel}</span>
                                        <FiArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* DESKTOP VIEW (lg+): 5-Column Stepped Arch Placement (Hover Open/Close) */}
                    <div className="hidden lg:block relative pt-2 pb-10">
                        <div className="relative z-10 grid lg:grid-cols-5 gap-5 items-end">
                        {servicesData.map((service, index) => {
                            const isActive = activeIndex === index;

                            return (
                                <div
                                    key={service.id}
                                    className="flex flex-col"
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onMouseLeave={() => setActiveIndex(null)}
                                >
                                    {/* Label Sitting Cleanly Above Card */}
                                    <div className="mb-2.5 flex items-baseline justify-between gap-2 px-0.5 text-left">
                                        <span
                                            className={`text-sm font-bold tracking-[-0.015em] transition-colors duration-300 ${
                                                isActive ? "text-[#0047E8]" : "text-[#07142F]"
                                            }`}
                                        >
                                            {service.shortTitle}
                                        </span>
                                        <span className="text-[10px] font-bold tracking-[0.16em] text-[#075BFA] shrink-0">
                                            {service.id}
                                        </span>
                                    </div>

                                    {/* Stepped Card Container (Smoothly Opens on Hover & Closes on Leave) */}
                                    <motion.div
                                        layout
                                        role="button"
                                        tabIndex={0}
                                        aria-expanded={isActive}
                                        aria-label={`${service.title} - ${isActive ? "Details expanded" : "Hover or tap to reveal details"}`}
                                        onClick={() =>
                                            setActiveIndex((prev) => (prev === index ? null : index))
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                setActiveIndex((prev) =>
                                                    prev === index ? null : index
                                                );
                                            }
                                        }}
                                        transition={{
                                            layout: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                                        }}
                                        className={`relative rounded-[22px] overflow-hidden cursor-pointer select-none transition-[border-color,box-shadow] duration-300 ease-out ${
                                            isActive
                                                ? "min-h-[340px] lg:h-[365px] border-[1.5px] border-[#075BFA] shadow-[0_24px_50px_rgba(7,91,250,0.22)]"
                                                : `${service.desktopHeightClass} border border-slate-200 bg-gradient-to-b from-[#EFF6FF] to-white shadow-[0_8px_24px_rgba(7,20,47,0.04)]`
                                        }`}
                                    >
                                        <AnimatePresence mode="wait" initial={false}>
                                            {isActive ? (
                                                <motion.div
                                                    key="details"
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 8 }}
                                                    transition={{
                                                        duration: 0.24,
                                                        ease: [0.22, 1, 0.36, 1],
                                                    }}
                                                    className="relative z-10 h-full min-h-[340px] lg:min-h-[365px] p-6 flex flex-col justify-between text-white"
                                                    style={{
                                                        background:
                                                            "linear-gradient(160deg, rgb(3, 10, 26) 0%, rgb(10, 35, 95) 55%, rgb(7, 91, 250) 100%)",
                                                    }}
                                                >
                                                    <div>
                                                        <span className="inline-block px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[10px] font-bold tracking-[0.16em] text-blue-100 uppercase mb-3.5">
                                                            {service.id} · SERVICE
                                                        </span>
                                                        <h3 className="text-lg font-bold font-sans leading-snug mb-2.5 text-white">
                                                            {service.title}
                                                        </h3>
                                                        <p className="text-[13px] leading-relaxed text-blue-100/90">
                                                            {service.desc}
                                                        </p>
                                                    </div>

                                                    <div className="pt-4 mt-4 border-t border-white/15">
                                                        <Link
                                                            href={service.href}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                handleServiceSelect(service.slug);
                                                            }}
                                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-sky-200 transition-colors group/cta"
                                                        >
                                                            <span>{service.exploreLabel}</span>
                                                            <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover/cta:translate-x-1" />
                                                        </Link>
                                                    </div>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="artwork"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="relative w-full h-full"
                                                >
                                                    <Image
                                                        src={service.image}
                                                        alt={service.title}
                                                        fill
                                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                                                        className="object-cover object-center mix-blend-multiply opacity-95 pointer-events-none"
                                                    />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </div>
                            );
                        })}
                        </div>

                        {/* Subtle Low-Opacity Nisschay Watermark Under Cards */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none select-none w-full text-center -mt-12 overflow-hidden"
                        >
                            <span className="block text-[150px] xl:text-[210px] leading-[0.82] font-black tracking-[-0.05em] bg-gradient-to-b from-[#0047E8]/[0.06] to-transparent bg-clip-text text-transparent">
                                nisschay
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
