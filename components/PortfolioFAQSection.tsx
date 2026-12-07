"use client";

import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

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
            className="w-full py-16 sm:py-24 lg:py-28 relative z-40 overflow-x-clip bg-white border-t border-slate-200/70"
        >
            <div className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Two-Column Editorial Layout (Left: Sticky Heading & Accent Copy | Right: 10 Hairline Questions) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
                    
                    {/* ========================================================
                        LEFT COLUMN: Hero-Matched Editorial Intro
                    ======================================================== */}
                    <div className="lg:col-span-5 flex flex-col justify-start lg:sticky lg:top-28">
                        <div className="inline-flex items-center gap-3 mb-4 select-none">
                            <span
                                className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                                aria-hidden="true"
                            />
                            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                FREQUENTLY ASKED QUESTIONS
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[46px] font-black font-display text-[#0047E8] tracking-tight leading-[1.08] mb-5">
                            Common Questions, Clear Answers.
                        </h2>

                        <div className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 space-y-2 max-w-md">
                            <p className="text-[#07142F] font-semibold text-base sm:text-[17px] leading-snug">
                                Everything you need to know about working with Nisschay.
                            </p>
                            <p className="text-[#52647E] text-sm sm:text-[15.5px] leading-relaxed font-sans">
                                Find answers to common questions about project budgets, timelines, ownership and working with Nisschay.
                            </p>
                        </div>
                    </div>

                    {/* ========================================================
                        RIGHT COLUMN: 10 Hairline Accordion Questions
                    ======================================================== */}
                    <div className="lg:col-span-7 border-t border-slate-200 divide-y divide-slate-200 select-none">
                        {portfolioFaqData.map((item, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <div
                                    key={item.id}
                                    className={`transition-colors duration-200 ${
                                        isOpen
                                            ? "bg-[#F8FAFF] rounded-2xl my-1.5 px-5 py-5 border border-[#DBEAFE]/80"
                                            : "px-2 py-5 hover:bg-slate-50/70"
                                    }`}
                                >
                                    {/* Accordion Trigger Button */}
                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={isOpen}
                                        aria-controls={`pfaq-answer-${item.id}`}
                                        id={`pfaq-question-${item.id}`}
                                        className="w-full flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#075BFA] rounded-xl cursor-pointer group"
                                    >
                                        <div className="flex items-center gap-4 flex-1 min-w-0">
                                            <span className="font-mono font-bold text-xs text-[#075BFA] w-6 shrink-0">
                                                {item.number}
                                            </span>

                                            <h3 className={`text-[15.5px] sm:text-[17px] font-bold font-display leading-snug transition-colors ${
                                                isOpen ? "text-[#0047E8]" : "text-[#07142F] group-hover:text-[#075BFA]"
                                            }`}>
                                                {item.question}
                                            </h3>
                                        </div>

                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                                                isOpen
                                                    ? "bg-[#075BFA] text-white"
                                                    : "bg-white text-[#52647E] border border-slate-300 group-hover:border-[#075BFA] group-hover:text-[#075BFA]"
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
                                                transition={{ duration: 0.25, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-[#52647E] text-sm sm:text-[15px] leading-relaxed pt-3 pl-10">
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
