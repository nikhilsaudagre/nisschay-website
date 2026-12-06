"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    LuMail,
    LuMapPin,
    LuClock,
    LuMessageSquare,
    LuShieldCheck,
    LuCode,
    LuMonitor,
    LuCpu,
    LuLoader,
    LuChevronDown,
    LuSparkles,
} from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiArrowRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

const serviceOptions = [
    "Website & Web Development",
    "Custom Software Development",
    "Application Development",
    "AI & Automation",
    "Cloud & DevOps",
    "Other",
];

const budgetOptions = [
    "Under ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000 – ₹3,00,000",
    "Above ₹3,00,000",
    "Not sure yet",
];

// Motion Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.05,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function NewContactView() {
    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        description: "",
    });

    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear field error when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    // Quick tag selector that links the hero tags to the form
    const handleQuickServiceSelect = (serviceName: string) => {
        setFormData((prev) => ({ ...prev, service: serviceName }));
        if (fieldErrors.service) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next.service;
                return next;
            });
        }
        const formEl = document.getElementById("project-enquiry-form");
        if (formEl) {
            formEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    };

    const validateForm = () => {
        const errors: Record<string, string> = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name.trim()) {
            errors.name = "Full name is required.";
        }
        if (!formData.email.trim()) {
            errors.email = "Email address is required.";
        } else if (!emailRegex.test(formData.email.trim())) {
            errors.email = "Please enter a valid email address.";
        }
        if (!formData.service) {
            errors.service = "Please select a service.";
        }
        if (!formData.description.trim()) {
            errors.description = "Project description is required.";
        } else if (formData.description.trim().length < 10) {
            errors.description = "Please provide a few more details (minimum 10 characters).";
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");

        if (!validateForm()) {
            return;
        }

        setStatus("submitting");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    company: formData.company,
                    selectedService: formData.service,
                    budget: formData.budget,
                    brief: formData.description,
                }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                setStatus("success");
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    company: "",
                    service: "",
                    budget: "",
                    description: "",
                });
            } else {
                setStatus("error");
                setErrorMessage(data.error || "Unable to send your inquiry. Please try again or email us directly.");
            }
        } catch (err: any) {
            setStatus("error");
            setErrorMessage("Network error occurred. Please check your connection or email us directly at hello@nisschay.com.");
        }
    };

    return (
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* ============================================================
                1. HERO SECTION — Text-Only, Tactile Tags, Dynamic Underline
            ============================================================ */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20"
            >
                {/* Small Pill Tag: Get in Touch */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.04, y: -2 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_12px_rgba(7,20,47,0.04)] mb-5 sm:mb-6 select-none hover:border-[#075BFA]/40 hover:shadow-xs transition-all cursor-default"
                >
                    <LuMail className="w-4 h-4 text-[#075BFA]" />
                    <span className="text-xs sm:text-[13px] font-bold text-[#07142F] tracking-wide">
                        Get in Touch
                    </span>
                </motion.div>

                {/* Main Heading with Signature Electric-Blue Animated Underline */}
                <motion.h1
                    variants={itemVariants}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#07142F] tracking-tight leading-[1.14] font-display mb-4 sm:mb-5"
                >
                    Let&apos;s Build Your{" "}
                    <span className="relative inline-block text-[#075BFA]">
                        Next Digital Product.
                        {/* Animated hand-drawn dynamic underline SVG */}
                        <svg
                            className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-[7px] sm:h-[9px] text-[#075BFA] pointer-events-none"
                            viewBox="0 0 300 12"
                            fill="none"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                        >
                            <motion.path
                                d="M 3 8 C 80 2, 220 2, 297 9.5"
                                stroke="currentColor"
                                strokeWidth="4.5"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </svg>
                    </span>
                </motion.h1>

                {/* Supporting Text */}
                <motion.p
                    variants={itemVariants}
                    className="text-slate-600 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-2xl mb-6 sm:mb-8 font-normal"
                >
                    Have an idea, a business challenge or a software requirement? Contact Nisschay to discuss{" "}
                    <strong className="font-semibold text-[#07142F]">custom software development</strong>, web applications, AI integration and business automation solutions.
                </motion.p>

                {/* Three Small Service Tags with Interactive Micro-selection */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 select-none"
                >
                    <motion.button
                        type="button"
                        onClick={() => handleQuickServiceSelect("Custom Software Development")}
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                            formData.service === "Custom Software Development"
                                ? "bg-[#075BFA] text-white shadow-[0_6px_18px_rgba(7,91,250,0.35)] border border-[#075BFA]"
                                : "bg-white text-[#07142F] border border-slate-200 shadow-[0_2px_8px_rgba(7,20,47,0.03)] hover:border-[#075BFA]/40 hover:shadow-[0_6px_16px_rgba(7,91,250,0.12)]"
                        }`}
                    >
                        <LuCode className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                            formData.service === "Custom Software Development" ? "text-white" : "text-[#075BFA]"
                        }`} />
                        <span>Custom Software</span>
                    </motion.button>

                    <motion.button
                        type="button"
                        onClick={() => handleQuickServiceSelect("Website & Web Development")}
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                            formData.service === "Website & Web Development"
                                ? "bg-[#075BFA] text-white shadow-[0_6px_18px_rgba(7,91,250,0.35)] border border-[#075BFA]"
                                : "bg-white text-[#07142F] border border-slate-200 shadow-[0_2px_8px_rgba(7,20,47,0.03)] hover:border-[#075BFA]/40 hover:shadow-[0_6px_16px_rgba(7,91,250,0.12)]"
                        }`}
                    >
                        <LuMonitor className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                            formData.service === "Website & Web Development" ? "text-white" : "text-[#075BFA]"
                        }`} />
                        <span>Web Development</span>
                    </motion.button>

                    <motion.button
                        type="button"
                        onClick={() => handleQuickServiceSelect("AI & Automation")}
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                            formData.service === "AI & Automation"
                                ? "bg-[#075BFA] text-white shadow-[0_6px_18px_rgba(7,91,250,0.35)] border border-[#075BFA]"
                                : "bg-white text-[#07142F] border border-slate-200 shadow-[0_2px_8px_rgba(7,20,47,0.03)] hover:border-[#075BFA]/40 hover:shadow-[0_6px_16px_rgba(7,91,250,0.12)]"
                        }`}
                    >
                        <LuCpu className={`w-4 h-4 transition-transform duration-200 group-hover:scale-110 ${
                            formData.service === "AI & Automation" ? "text-white" : "text-[#075BFA]"
                        }`} />
                        <span>AI &amp; Automation</span>
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* ============================================================
                2. MAIN CONTACT LAYOUT (Two-Column Floating Grid)
            ============================================================ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-16 sm:mb-20 md:mb-24">
                {/* --------------------------------------------------------
                    LEFT COLUMN: Direct Contact Info & Social Cards (col-span-5)
                -------------------------------------------------------- */}
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-5 flex flex-col gap-6 w-full"
                >
                    {/* Card 1: Let's Connect Directly */}
                    <motion.div
                        whileHover={{ y: -4, boxShadow: "0 28px 55px -10px rgba(7,20,47,0.08), 0 8px 20px rgba(7,20,47,0.03)" }}
                        transition={{ duration: 0.25 }}
                        className="w-full bg-white rounded-[26px] border border-slate-200/90 shadow-[0_20px_45px_-10px_rgba(7,20,47,0.05),0_4px_16px_rgba(7,20,47,0.02)] p-6 sm:p-7 relative overflow-hidden"
                    >
                        {/* Subtle corner light tint */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />

                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#07142F] tracking-tight font-display mb-6">
                            Let&apos;s Connect Directly
                        </h2>

                        <div className="flex flex-col gap-5">
                            {/* Email */}
                            <div className="flex items-start gap-3.5 group cursor-pointer">
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
                                    transition={{ duration: 0.3 }}
                                    className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#075BFA] shrink-0 shadow-xs mt-0.5"
                                >
                                    <LuMail className="w-5 h-5" />
                                </motion.div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-500 font-medium">Email</span>
                                    <a
                                        href="mailto:hello@nisschay.com"
                                        className="text-sm sm:text-[15px] font-bold text-[#07142F] group-hover:text-[#075BFA] transition-colors"
                                    >
                                        hello@nisschay.com
                                    </a>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="flex items-start gap-3.5 group">
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
                                    transition={{ duration: 0.3 }}
                                    className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#075BFA] shrink-0 shadow-xs mt-0.5"
                                >
                                    <LuMapPin className="w-5 h-5" />
                                </motion.div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-500 font-medium">Location</span>
                                    <span className="text-sm sm:text-[15px] font-bold text-[#07142F]">
                                        Amravati, Maharashtra, India
                                    </span>
                                </div>
                            </div>

                            {/* Response Time */}
                            <div className="flex items-start gap-3.5 group">
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
                                    transition={{ duration: 0.3 }}
                                    className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#075BFA] shrink-0 shadow-xs mt-0.5"
                                >
                                    <LuClock className="w-5 h-5" />
                                </motion.div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-slate-500 font-medium">Response Time</span>
                                    <span className="text-sm sm:text-[15px] font-bold text-[#07142F]">
                                        Within 1–2 business days
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Follow Nisschay */}
                    <motion.div
                        whileHover={{ y: -4, boxShadow: "0 28px 55px -10px rgba(7,20,47,0.08), 0 8px 20px rgba(7,20,47,0.03)" }}
                        transition={{ duration: 0.25 }}
                        className="w-full bg-white rounded-[26px] border border-slate-200/90 shadow-[0_20px_45px_-10px_rgba(7,20,47,0.05),0_4px_16px_rgba(7,20,47,0.02)] p-6 sm:p-7 relative overflow-hidden"
                    >
                        <h2 className="text-xl font-extrabold text-[#07142F] tracking-tight font-display mb-1.5">
                            Follow Nisschay
                        </h2>
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal mb-5">
                            Stay connected for updates, insights and what we&apos;re building next.
                        </p>

                        <div className="flex items-center gap-3">
                            {/* LinkedIn */}
                            <motion.a
                                href="https://www.linkedin.com/company/nisschay"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Nisschay on LinkedIn"
                                whileHover={{ scale: 1.08, y: -2 }}
                                whileTap={{ scale: 0.94 }}
                                className="w-11 h-11 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white flex items-center justify-center shadow-xs hover:shadow-md transition-colors"
                            >
                                <FaLinkedinIn className="w-5 h-5" />
                            </motion.a>

                            {/* X (Twitter) */}
                            <motion.a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Nisschay on X"
                                whileHover={{ scale: 1.08, y: -2 }}
                                whileTap={{ scale: 0.94 }}
                                className="w-11 h-11 rounded-xl bg-black hover:bg-neutral-800 text-white flex items-center justify-center shadow-xs hover:shadow-md transition-colors"
                            >
                                <FaXTwitter className="w-5 h-5" />
                            </motion.a>
                        </div>
                    </motion.div>
                </motion.div>

                {/* --------------------------------------------------------
                    RIGHT COLUMN: Project Enquiry Form (col-span-7)
                -------------------------------------------------------- */}
                <motion.div
                    id="project-enquiry-form"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ boxShadow: "0 30px 65px -12px rgba(7,20,47,0.10), 0 8px 24px rgba(7,20,47,0.03)" }}
                    className="lg:col-span-7 w-full bg-white rounded-[28px] border border-slate-200/90 shadow-[0_24px_50px_-12px_rgba(7,20,47,0.06),0_6px_20px_rgba(7,20,47,0.02)] p-6 sm:p-8 md:p-10 relative overflow-hidden transition-all duration-300"
                >
                    {/* Atmospheric top glow inside card */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

                    {/* Header */}
                    <div className="flex items-center gap-3.5 mb-6 sm:mb-7 relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#075BFA] shrink-0 shadow-xs">
                            <LuMessageSquare className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-[#07142F] tracking-tight font-display leading-tight">
                                Tell Us About Your Project.
                            </h2>
                            <p className="text-xs sm:text-[13.5px] text-slate-500 font-normal mt-0.5">
                                A few details will help us understand your requirements.
                            </p>
                        </div>
                    </div>

                    {/* Status Feedback Banners */}
                    <AnimatePresence mode="wait">
                        {status === "success" ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="p-7 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-emerald-900 flex flex-col items-center text-center gap-3.5 shadow-xs"
                            >
                                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-xs">
                                    <FiCheckCircle className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-emerald-950 font-display">
                                    Project Inquiry Received!
                                </h3>
                                <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed max-w-md">
                                    Thank you for reaching out. We have received your project details and will review them promptly. Expect to hear back from our team within 1–2 business days.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus("idle")}
                                    className="mt-2 px-6 py-2.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 rounded-full hover:bg-emerald-50 shadow-2xs transition-all cursor-pointer"
                                >
                                    Send Another Message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 sm:gap-6 relative z-10">
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3 text-xs sm:text-sm"
                                    >
                                        <FiAlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                        <span>{errorMessage}</span>
                                    </motion.div>
                                )}

                                {/* Field: Full Name * */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="contact-name" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                        Full Name <span className="text-[#075BFA]">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        required
                                        className={`w-full px-4 py-3 rounded-[16px] bg-[#F8F9FC] border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
                                            fieldErrors.name
                                                ? "border-rose-400 bg-rose-50/20 focus:border-rose-500"
                                                : "border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12"
                                        }`}
                                    />
                                    {fieldErrors.name && (
                                        <span className="text-[11px] text-rose-500 font-medium">{fieldErrors.name}</span>
                                    )}
                                </div>

                                {/* Two-Column Row: Email & Phone */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    {/* Email Address * */}
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="contact-email" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                            Email Address <span className="text-[#075BFA]">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            id="contact-email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="you@example.com"
                                            required
                                            className={`w-full px-4 py-3 rounded-[16px] bg-[#F8F9FC] border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
                                                fieldErrors.email
                                                    ? "border-rose-400 bg-rose-50/20 focus:border-rose-500"
                                                    : "border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12"
                                            }`}
                                        />
                                        {fieldErrors.email && (
                                            <span className="text-[11px] text-rose-500 font-medium">{fieldErrors.email}</span>
                                        )}
                                    </div>

                                    {/* Phone Number (Optional) */}
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="contact-phone" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                            Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="contact-phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-4 py-3 rounded-[16px] bg-[#F8F9FC] border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
                                        />
                                    </div>
                                </div>

                                {/* Field: Company / Business Name (Optional) */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="contact-company" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                        Company / Business Name <span className="text-slate-400 font-normal">(Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        placeholder="Your company or business name"
                                        className="w-full px-4 py-3 rounded-[16px] bg-[#F8F9FC] border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
                                    />
                                </div>

                                {/* Two-Column Row: Service Dropdown & Budget Dropdown */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="contact-service" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                            What Do You Need Help With? <span className="text-[#075BFA]">*</span>
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="contact-service"
                                                name="service"
                                                value={formData.service}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 pr-10 rounded-[16px] bg-[#F8F9FC] border text-xs sm:text-sm text-[#07142F] appearance-none outline-none transition-all cursor-pointer shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
                                                    fieldErrors.service
                                                        ? "border-rose-400 bg-rose-50/20 focus:border-rose-500"
                                                        : "border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12"
                                                }`}
                                            >
                                                <option value="" disabled>Select a service</option>
                                                {serviceOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                            <LuChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                        </div>
                                        {fieldErrors.service && (
                                            <span className="text-[11px] text-rose-500 font-medium">{fieldErrors.service}</span>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="contact-budget" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                            Estimated Budget <span className="text-slate-400 font-normal">(Optional)</span>
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="contact-budget"
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleInputChange}
                                                className="w-full px-4 py-3 pr-10 rounded-[16px] bg-[#F8F9FC] border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] appearance-none outline-none transition-all cursor-pointer shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
                                            >
                                                <option value="">Select your budget</option>
                                                {budgetOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                            <LuChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>

                                {/* Field: Project Description * */}
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="contact-desc" className="text-xs sm:text-[13px] font-bold text-[#07142F]">
                                        Project Description <span className="text-[#075BFA]">*</span>
                                    </label>
                                    <textarea
                                        id="contact-desc"
                                        name="description"
                                        rows={4}
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="Tell us about your project, your goals, and any key requirements..."
                                        required
                                        className={`w-full px-4 py-3 rounded-[16px] bg-[#F8F9FC] border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all resize-y shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
                                            fieldErrors.description
                                                ? "border-rose-400 bg-rose-50/20 focus:border-rose-500"
                                                : "border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12"
                                        }`}
                                    />
                                    {fieldErrors.description && (
                                        <span className="text-[11px] text-rose-500 font-medium">{fieldErrors.description}</span>
                                    )}
                                </div>

                                {/* Notice: Privacy & Data Protection (DPDP Act, 2023) */}
                                <div className="p-4 rounded-[16px] bg-blue-50/60 border border-blue-100/90 flex items-start gap-3 select-none">
                                    <LuShieldCheck className="w-5 h-5 text-[#075BFA] shrink-0 mt-0.5" />
                                    <div className="flex flex-col text-left">
                                        <h4 className="text-xs font-bold text-[#07142F] mb-1">
                                            Privacy &amp; Data Protection (DPDP Act, 2023)
                                        </h4>
                                        <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed font-normal">
                                            We collect and use your information only to respond to your enquiry and discuss your project, in accordance with the Digital Personal Data Protection (DPDP) Act, 2023. Read our{" "}
                                            <Link
                                                href="/privacy"
                                                className="text-[#075BFA] font-semibold underline hover:text-[#0047d6] transition-colors"
                                            >
                                                Privacy Policy.
                                            </Link>
                                        </p>
                                    </div>
                                </div>

                                {/* Submit Button with Micro-Sheen and Magnetic Press */}
                                <motion.button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    whileHover={{ scale: 1.015, boxShadow: "0 8px 24px rgba(7, 91, 250, 0.40)" }}
                                    whileTap={{ scale: 0.985 }}
                                    className="group w-full py-4 px-6 rounded-full bg-[#075BFA] hover:bg-[#0047d6] text-white font-bold font-outfit text-sm sm:text-[15px] shadow-[0_4px_16px_rgba(7,91,250,0.30)] transition-colors duration-200 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer select-none relative overflow-hidden"
                                >
                                    {/* Subtle button sheen line on hover */}
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

                                    {status === "submitting" ? (
                                        <>
                                            <LuLoader className="w-4 h-4 animate-spin" />
                                            <span>Sending Inquiry...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Send Project Inquiry</span>
                                            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* ============================================================
                3. FOUR-PERSON TEAM ILLUSTRATION (Bottom Centered over Soft Blue Wave)
            ============================================================ */}
            <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center select-none pt-4 sm:pt-6"
            >
                {/* Soft Organic Sky-Blue Studio Landscape Curves */}
                <div className="absolute inset-x-0 bottom-0 pointer-events-none -z-10 h-[280px] sm:h-[340px] md:h-[420px] overflow-hidden flex items-end">
                    <svg
                        className="w-full h-full text-blue-200/50"
                        viewBox="0 0 1200 400"
                        fill="none"
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <linearGradient id="contact-blue-wave-1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#075BFA" stopOpacity="0.10" />
                                <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.18" />
                                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.30" />
                            </linearGradient>
                            <linearGradient id="contact-blue-wave-2" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.14" />
                                <stop offset="100%" stopColor="#bfdbfe" stopOpacity="0.35" />
                            </linearGradient>
                        </defs>
                        {/* Background smooth wavy curve */}
                        <path
                            d="M 0 260 C 200 170, 420 140, 600 200 C 780 260, 980 160, 1200 230 L 1200 400 L 0 400 Z"
                            fill="url(#contact-blue-wave-1)"
                        />
                        {/* Foreground smooth organic landscape wave */}
                        <path
                            d="M 0 320 C 220 210, 380 230, 580 290 C 780 350, 1000 210, 1200 280 L 1200 400 L 0 400 Z"
                            fill="url(#contact-blue-wave-2)"
                        />
                    </svg>
                </div>

                {/* Team Image & Accompanying Action Sparks */}
                <div className="relative w-full max-w-[880px] mx-auto z-10">
                    {/* Left Radiating Spark (Pulsing / Shimmering) */}
                    <motion.div
                        animate={{
                            scale: [1, 1.14, 1],
                            opacity: [0.75, 1, 0.75],
                            rotate: [0, -3, 0],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 3,
                            ease: "easeInOut",
                        }}
                        className="absolute -left-2 sm:left-4 md:left-8 top-[16%] sm:top-[18%] z-20 pointer-events-none text-[#075BFA] drop-shadow-[0_2px_8px_rgba(7,91,250,0.35)]"
                    >
                        <svg className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                            <path d="M 24 10 L 8 4" />
                            <path d="M 22 20 L 4 20" />
                            <path d="M 24 30 L 8 36" />
                        </svg>
                    </motion.div>

                    {/* Right Radiating Spark (Pulsing / Shimmering) */}
                    <motion.div
                        animate={{
                            scale: [1, 1.14, 1],
                            opacity: [0.75, 1, 0.75],
                            rotate: [0, 3, 0],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 3,
                            delay: 0.6,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-2 sm:right-4 md:right-8 top-[16%] sm:top-[18%] z-20 pointer-events-none text-[#075BFA] drop-shadow-[0_2px_8px_rgba(7,91,250,0.35)]"
                    >
                        <svg className="w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                            <path d="M 16 10 L 32 4" />
                            <path d="M 18 20 L 36 20" />
                            <path d="M 16 30 L 32 36" />
                        </svg>
                    </motion.div>

                    {/* The 4-Person Team Illustration with Gentle Floating Breathing Motion */}
                    <motion.div
                        animate={{
                            y: [0, -6, 0],
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 5.5,
                            ease: "easeInOut",
                        }}
                    >
                        <Image
                            src="/images/nisschay_four_person_team.webp"
                            alt="Nisschay engineering and product team"
                            width={1807}
                            height={870}
                            priority
                            unoptimized
                            className="w-full h-auto object-contain block mx-auto pointer-events-none select-none drop-shadow-[0_16px_32px_rgba(7,20,47,0.06)]"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 95vw, 880px"
                        />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
