"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiPlus, FiMinus, FiArrowRight } from "react-icons/fi";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface FAQItem {
    id: string;
    number: string;
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        id: "faq-01",
        number: "01",
        question: "What IT services does Nisschay provide?",
        answer: "We provide website and web application development, custom software development, AI and business automation, cloud and DevOps solutions, and managed IT services.",
    },
    {
        id: "faq-02",
        number: "02",
        question: "Can you build custom software for my business?",
        answer: "Yes. We develop custom software and web applications tailored to your business requirements, workflows and operational needs.",
    },
    {
        id: "faq-03",
        number: "03",
        question: "How much does website or software development cost?",
        answer: "Project costs depend on the scope, features, integrations and complexity. Contact us with your requirements to receive a project-specific estimate.",
    },
    {
        id: "faq-04",
        number: "04",
        question: "How long does a typical project take?",
        answer: "Project timelines depend on the requirements and complexity. We define the expected milestones and delivery schedule after understanding your project.",
    },
    {
        id: "faq-05",
        number: "05",
        question: "Will my website or application work on mobile devices?",
        answer: "Yes. We build responsive digital experiences designed to work across mobile phones, tablets and desktop screens.",
    },
    {
        id: "faq-06",
        number: "06",
        question: "Do you provide maintenance and technical support after launch?",
        answer: "Yes. We can discuss ongoing maintenance, updates and technical support according to your project's requirements.",
    },
    {
        id: "faq-07",
        number: "07",
        question: "Can you improve my existing website or software?",
        answer: "Yes. We can assess your existing solution and help improve its functionality, performance, user experience and technical capabilities.",
    },
];

export default function ServicesFAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const shouldReduceMotion = Boolean(useReducedMotion());

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            id="faq"
            aria-label="Frequently Asked Questions"
            className="w-full pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-14 lg:pb-16 relative overflow-x-clip bg-transparent"
        >
            {/* ============================================================
                TOP TWO-COLUMN EDITORIAL FAQ
            ============================================================ */}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-16 sm:mb-20 lg:mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
                    {/* Left Column: Sticky Editorial Intro (No 3D Character) */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col justify-start">
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                FAQ
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold font-sans text-[#0047E8] tracking-[-0.03em] leading-[1.06] mb-6">
                            Frequently Asked
                            <br />
                            Questions
                        </h2>

                        <p className="border-l-2 border-[#075BFA] pl-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-md mb-8">
                            Have questions about our services, process or working with Nisschay? Here are the answers to the most common ones.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#075BFA] hover:text-[#0047E8] transition-colors group w-fit"
                        >
                            <span>Ask a Specific Question</span>
                            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    {/* Right Column: Hairline-Divided 7-Item Accordion */}
                    <div className="lg:col-span-7 border-y border-slate-200 divide-y divide-slate-200 select-none">
                        {faqData.map((item, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={item.id}
                                    className={`transition-colors duration-200 ${
                                        isOpen
                                            ? "bg-gradient-to-r from-[#EFF6FF]/90 via-[#F8FBFF]/60 to-transparent border-l-[3px] border-l-[#075BFA]"
                                            : "bg-transparent hover:bg-slate-50/70"
                                    } px-4 sm:px-5 py-5`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-answer-${item.id}`}
                                        id={`faq-question-${item.id}`}
                                        className="w-full flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075BFA] rounded-lg cursor-pointer"
                                    >
                                        <div className="flex items-center gap-4 flex-1 min-w-0">
                                            <span
                                                className={`text-xs font-bold tracking-[0.16em] shrink-0 transition-colors ${
                                                    isOpen ? "text-[#075BFA]" : "text-slate-400"
                                                }`}
                                            >
                                                {item.number}
                                            </span>
                                            <h3
                                                className={`text-[15.5px] sm:text-base lg:text-[17px] font-bold font-sans leading-snug transition-colors ${
                                                    isOpen ? "text-[#0047E8]" : "text-[#07142F]"
                                                }`}
                                            >
                                                {item.question}
                                            </h3>
                                        </div>

                                        <span
                                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                                                isOpen
                                                    ? "bg-white border-[#075BFA]/25 text-[#075BFA]"
                                                    : "bg-white border-slate-200 text-slate-500"
                                            }`}
                                            aria-hidden="true"
                                        >
                                            {isOpen ? (
                                                <FiMinus className="w-3.5 h-3.5 stroke-[2.5]" />
                                            ) : (
                                                <FiPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                                            )}
                                        </span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={`faq-answer-${item.id}`}
                                                role="region"
                                                aria-labelledby={`faq-question-${item.id}`}
                                                initial={
                                                    shouldReduceMotion
                                                        ? { opacity: 1, height: "auto" }
                                                        : { opacity: 0, height: 0 }
                                                }
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.26, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed pt-3 pl-8 sm:pl-9">
                                                    {item.answer}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ============================================================
                BOTTOM CTA BANNER: FULL END-TO-END SINGLE-COLOUR #075BFA
            ============================================================ */}
            <div className="relative w-full bg-[#075BFA] py-14 sm:py-16 lg:py-20 overflow-hidden">
                {/* Subtle single-hue depth glow */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-28 -right-20 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_70%)]"
                />
                {/* Subtle architectural watermark */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-3 right-4 sm:right-10 lg:right-16"
                >
                    <span className="block text-[96px] sm:text-[140px] lg:text-[170px] leading-[0.82] font-extrabold tracking-[-0.04em] text-white/[0.08]">
                        nisschay
                    </span>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <span className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
                            <span className="h-px w-6 bg-white/45" aria-hidden="true" />
                            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/90">
                                GET STARTED
                            </span>
                        </div>

                        <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-sans tracking-[-0.03em] leading-[1.08] text-white mb-3">
                            Still have questions?
                        </h3>

                        <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                            Tell us what you&apos;re planning. Let&apos;s discuss the right solution for your business.
                        </p>
                    </div>

                    <Link
                        href="/contact"
                        className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white hover:bg-blue-50 text-[#075BFA] text-sm font-bold font-sans rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shrink-0 group"
                    >
                        <span>Talk to Our Team</span>
                        <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
