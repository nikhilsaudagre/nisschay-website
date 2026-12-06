"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { FiPlus, FiMinus } from "react-icons/fi";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const caveat = Caveat({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

interface FAQItem {
    id: string;
    number: string;
    question: string;
    answer: string;
}

const portfolioFaqData: FAQItem[] = [
    {
        id: "pfaq-01",
        number: "01",
        question: "Can you build a similar project for my business?",
        answer: "Yes! We can build software based on your business needs. We'll first understand your requirements and then suggest the right solution for your business.",
    },
    {
        id: "pfaq-02",
        number: "02",
        question: "I have a limited budget. Can you still help me?",
        answer: "Yes. We can discuss your budget and focus on the most important features first. We can also plan the project in phases so you can build more over time.",
    },
    {
        id: "pfaq-03",
        number: "03",
        question: "What if I don't like the design or direction?",
        answer: "Your feedback matters. We discuss the design with you before development and make agreed changes along the way to ensure the final product meets your expectations.",
    },
    {
        id: "pfaq-04",
        number: "04",
        question: "What if my project idea changes halfway through?",
        answer: "That's okay. We understand that ideas can change. We'll discuss the new requirements, explain how they affect the cost and timeline, and agree on the changes before moving forward.",
    },
    {
        id: "pfaq-05",
        number: "05",
        question: "How long does a typical project take?",
        answer: "It depends on the project's size, features and complexity. After understanding your requirements, we'll provide an estimated timeline and development plan.",
    },
    {
        id: "pfaq-06",
        number: "06",
        question: "Will I own the code and design?",
        answer: "Yes. Ownership and handover terms will be clearly defined in your project agreement. Once the agreed payments are complete, we'll hand over the project files and source code as agreed.",
    },
    {
        id: "pfaq-07",
        number: "07",
        question: "What if something breaks after launch?",
        answer: "We can provide maintenance and technical support after launch. The support period, coverage and any additional costs will be discussed before the project begins.",
    },
    {
        id: "pfaq-08",
        number: "08",
        question: "Do I need to understand technical stuff?",
        answer: "Not at all. We'll explain everything in simple language, guide you through important decisions and handle the technical work.",
    },
    {
        id: "pfaq-09",
        number: "09",
        question: "Can you sign an NDA before we discuss my idea?",
        answer: "Yes. We can sign a Non-Disclosure Agreement (NDA) before discussing confidential project details.",
    },
    {
        id: "pfaq-10",
        number: "10",
        question: "What if I'm not sure exactly what I need?",
        answer: "That's completely fine. Tell us about your business and the problem you want to solve. We'll help you understand the options and plan a suitable solution.",
    },
];

export default function PortfolioFAQSection() {
    // First question is open by default for rich layout presentation
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const shouldReduceMotion = useReducedMotion();

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            id="faq"
            aria-label="Frequently Asked Questions"
            className="w-full py-16 sm:py-24 lg:py-32 relative overflow-x-clip bg-transparent"
        >
            <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Two-Column Layout (Left: Heading, Description & 3D Character | Right: 10 Accordion Questions) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
                    
                    {/* ========================================================
                        LEFT COLUMN: Intro & Supplied 3D Character Illustration
                    ======================================================== */}
                    <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-28">
                        
                        {/* Small Eyebrow Label: FREQUENTLY ASKED QUESTIONS */}
                        <div className="inline-flex items-center gap-2.5 mb-3.5 select-none">
                            <span className="w-5 sm:w-6 h-[2px] bg-[#075BFA] rounded-full" aria-hidden="true" />
                            <span className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.2em] text-[#075BFA] uppercase">
                                FREQUENTLY ASKED QUESTIONS
                            </span>
                        </div>

                        {/* Main Heading with Brand Underline Arc */}
                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[46px] font-black font-display text-[#07142F] tracking-tight leading-[1.12] mb-3">
                            Common Questions,{" "}
                            <span className="relative inline-block text-[#075BFA] whitespace-nowrap">
                                Clear Answers.
                                <svg
                                    className="absolute -bottom-1 sm:-bottom-1.5 left-0 w-full h-2 sm:h-2.5 text-[#075BFA] pointer-events-none"
                                    viewBox="0 0 160 12"
                                    fill="none"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M2 9C40 2 120 2 158 9"
                                        stroke="currentColor"
                                        strokeWidth="3.6"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </h2>

                        {/* Supporting Heading in Caveat script */}
                        <p className={`${caveat.className} text-xl sm:text-2xl md:text-[25px] font-bold text-[#075BFA] mb-3 leading-tight`}>
                            Everything you need to know about working with Nisschay.
                        </p>

                        {/* Description */}
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans max-w-md mb-6 sm:mb-8">
                            Find answers to common questions about project budgets, timelines, ownership and working with Nisschay.
                        </p>

                        {/* Supplied 3D Nisschay Character Illustration with Laptop Desk */}
                        <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[460px] mx-auto lg:mx-0 mt-1">
                            <Image
                                src="/images/portfolio/nisschay-faq-person-desk.webp"
                                alt="Nisschay team member standing beside desk with laptop and question bubbles, ready to help."
                                width={1024}
                                height={935}
                                className="w-full h-auto object-contain select-none"
                                sizes="(max-width: 640px) 360px, (max-width: 1024px) 420px, 460px"
                                priority
                            />
                        </div>

                    </div>

                    {/* ========================================================
                        RIGHT COLUMN: 10 Accordion Questions
                    ======================================================== */}
                    <div className="lg:col-span-7 flex flex-col space-y-3.5 sm:space-y-4 select-none">
                        {portfolioFaqData.map((item, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={item.id}
                                    className={`rounded-2xl transition-all duration-300 border ${
                                        isOpen
                                            ? "bg-[#EBF3FE] border-[#BFDBFE] shadow-[0_6px_22px_rgba(7,91,250,0.09)]"
                                            : "bg-white/95 hover:bg-[#FAF9F5] border-[#E2D9CC] hover:border-blue-200 shadow-[0_2px_8px_rgba(7,20,47,0.02)]"
                                    } p-4 sm:p-5`}
                                >
                                    {/* Accordion Trigger Button */}
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={isOpen}
                                        aria-controls={`pfaq-answer-${item.id}`}
                                        id={`pfaq-question-${item.id}`}
                                        className="w-full flex items-center justify-between text-left gap-3.5 sm:gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075BFA] rounded-xl cursor-pointer"
                                    >
                                        {/* Number Badge & Question Text */}
                                        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                                            {/* Number Badge (01 to 10) */}
                                            <span
                                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs sm:text-[13px] shrink-0 transition-colors duration-200 ${
                                                    isOpen
                                                        ? "bg-[#D9EAFE] text-[#075BFA]"
                                                        : "bg-slate-100 text-slate-600"
                                                }`}
                                            >
                                                {item.number}
                                            </span>

                                            {/* Question Heading */}
                                            <h3 className="text-[15px] sm:text-base lg:text-[16.5px] font-bold font-display text-[#07142F] leading-snug">
                                                {item.question}
                                            </h3>
                                        </div>

                                        {/* Expand / Collapse Circular Icon Button */}
                                        <div
                                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                                                isOpen
                                                    ? "bg-white text-[#075BFA] shadow-xs"
                                                    : "bg-slate-50 text-slate-500 border border-slate-200/80"
                                            }`}
                                            aria-hidden="true"
                                        >
                                            {isOpen ? (
                                                <FiMinus className="w-4 h-4 stroke-[2.5]" />
                                            ) : (
                                                <FiPlus className="w-4 h-4 stroke-[2.5]" />
                                            )}
                                        </div>
                                    </button>

                                    {/* Smoothly Animated Expandable Answer Panel */}
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={`pfaq-answer-${item.id}`}
                                                role="region"
                                                aria-labelledby={`pfaq-question-${item.id}`}
                                                initial={
                                                    shouldReduceMotion
                                                        ? { opacity: 1, height: "auto" }
                                                        : { opacity: 0, height: 0 }
                                                }
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={
                                                    shouldReduceMotion
                                                        ? { opacity: 0, height: 0 }
                                                        : { opacity: 0, height: 0 }
                                                }
                                                transition={{ duration: 0.28, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-slate-600 text-xs sm:text-[14.5px] leading-relaxed pt-3 sm:pt-3.5 pl-10 sm:pl-12">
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
        </section>
    );
}
