"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    LuShieldCheck,
    LuLoader,
    LuChevronDown,
    LuMail,
} from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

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
                setErrorMessage("Form service is currently unavailable. Please connect with us directly via email.");
            }
        } catch (err: any) {
            setStatus("error");
            setErrorMessage("Form service is currently unavailable. Please connect with us directly via email.");
        }
    };

    return (
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* ============================================================
                2-COLUMN SPLIT EDITORIAL CONTACT LAYOUT
            ============================================================ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* --------------------------------------------------------
                    LEFT COLUMN: Editorial Hero + Hairline Direct Contact
                -------------------------------------------------------- */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col w-full"
                >
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-3 mb-4 sm:mb-5 select-none"
                    >
                        <span
                            className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                            aria-hidden="true"
                        />
                        <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                        <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                            GET IN TOUCH
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-3xl sm:text-4xl lg:text-[48px] font-black text-[#0047E8] tracking-tight leading-[1.07] font-display mb-5"
                    >
                        Let&apos;s Build Your Next Digital Product.
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base leading-relaxed mb-8 font-normal"
                    >
                        Have an idea, a business challenge or a software requirement? Contact Nisschay to discuss{" "}
                        <strong className="font-semibold text-[#07142F]">custom software development</strong>, web applications, AI integration and business automation solutions.
                    </motion.p>

                    {/* Hairline Contact Rows */}
                    <motion.div
                        variants={itemVariants}
                        className="border-t border-slate-200 divide-y divide-slate-200"
                    >
                        <a
                            href="mailto:hello@nisschay.com"
                            className="py-4 flex items-center justify-between group"
                        >
                            <div>
                                <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#075BFA] mb-0.5">
                                    Email
                                </span>
                                <span className="text-sm sm:text-[15px] font-bold text-[#07142F] group-hover:text-[#075BFA] transition-colors">
                                    hello@nisschay.com
                                </span>
                            </div>
                            <FiArrowRight className="w-4 h-4 text-[#075BFA] group-hover:translate-x-0.5 transition-transform" />
                        </a>

                        <div className="py-4">
                            <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#075BFA] mb-0.5">
                                Location
                            </span>
                            <span className="text-sm sm:text-[15px] font-bold text-[#07142F]">
                                Amravati, Maharashtra, India
                            </span>
                        </div>

                        <div className="py-4">
                            <span className="block text-[11px] font-bold tracking-[0.16em] uppercase text-[#075BFA] mb-0.5">
                                Response Time
                            </span>
                            <span className="text-sm sm:text-[15px] font-bold text-[#07142F]">
                                Within 1–2 business days
                            </span>
                        </div>
                    </motion.div>

                    {/* Inline Social Links */}
                    <motion.div
                        variants={itemVariants}
                        className="pt-5 flex items-center justify-between gap-4"
                    >
                        <span className="text-xs sm:text-[13px] text-[#52647E] font-medium">
                            Follow Nisschay for updates
                        </span>
                        <div className="flex items-center gap-2.5">
                            <a
                                href="https://www.linkedin.com/company/nisschay"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Nisschay on LinkedIn"
                                className="w-10 h-10 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white flex items-center justify-center transition-colors"
                            >
                                <FaLinkedinIn className="w-4 h-4" />
                            </a>
                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Nisschay on X"
                                className="w-10 h-10 rounded-xl bg-black hover:bg-neutral-800 text-white flex items-center justify-center transition-colors"
                            >
                                <FaXTwitter className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>
                </motion.div>

                {/* --------------------------------------------------------
                    RIGHT COLUMN: Focused Project Enquiry Form Card (col-span-7)
                -------------------------------------------------------- */}
                <motion.div
                    id="project-enquiry-form"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-7 w-full bg-[#F8FAFF] rounded-[28px] border border-[#DBEAFE] p-6 sm:p-8 md:p-10 relative overflow-hidden"
                >
                    {/* Subtle Architectural Brand Watermark */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -bottom-3 right-5 sm:right-8 z-0"
                    >
                        <span className="block text-[88px] sm:text-[128px] lg:text-[148px] leading-[0.82] font-display font-black tracking-[-0.05em] text-[#075BFA]/[0.05]">
                            nisschay
                        </span>
                    </div>

                    {/* Header */}
                    <div className="mb-6 relative z-10">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#07142F] tracking-tight font-display leading-tight">
                            Tell Us About Your Project.
                        </h2>
                        <p className="text-xs sm:text-[13.5px] text-[#52647E] font-normal mt-1">
                            A few details will help us understand your requirements.
                        </p>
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
                                        className={`w-full px-4 py-3 rounded-[16px] bg-white border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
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
                                            className={`w-full px-4 py-3 rounded-[16px] bg-white border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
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
                                            className="w-full px-4 py-3 rounded-[16px] bg-white border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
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
                                        className="w-full px-4 py-3 rounded-[16px] bg-white border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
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
                                                className={`w-full px-4 py-3 pr-10 rounded-[16px] bg-white border text-xs sm:text-sm text-[#07142F] appearance-none outline-none transition-all cursor-pointer shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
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
                                                className="w-full px-4 py-3 pr-10 rounded-[16px] bg-white border border-slate-200 hover:border-slate-300 focus:border-[#075BFA] focus:bg-white focus:ring-4 focus:ring-[#075BFA]/12 text-xs sm:text-sm text-[#07142F] appearance-none outline-none transition-all cursor-pointer shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)]"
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
                                        className={`w-full px-4 py-3 rounded-[16px] bg-white border text-xs sm:text-sm text-[#07142F] placeholder:text-slate-400 outline-none transition-all resize-y shadow-[inset_0_1px_2px_rgba(7,20,47,0.02)] ${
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
                                <div className="p-4 rounded-[16px] bg-white border border-[#DBEAFE] flex items-start gap-3 select-none">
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

                                {/* Submit Button (No Blue Shadow Glow) */}
                                <button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    className="group w-full py-4 px-6 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white font-bold font-outfit text-sm sm:text-[15px] transition-colors duration-200 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 cursor-pointer select-none active:scale-[0.99]"
                                >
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
                                </button>

                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 sm:p-5 rounded-2xl bg-white border border-[#BFDBFE] text-[#07142F] flex flex-col gap-3 text-xs sm:text-sm shadow-[0_4px_16px_rgba(7,91,250,0.06)]"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#EEF4FF] text-[#075BFA] flex items-center justify-center shrink-0 mt-0.5">
                                                <LuMail className="w-4 h-4" />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <p className="font-semibold text-[#07142F]">
                                                    {errorMessage}
                                                </p>
                                                <a
                                                    href={`mailto:hello@nisschay.com?subject=${encodeURIComponent(
                                                        `Project Inquiry: ${formData.service || "General"} - ${formData.name || "Client"}`
                                                    )}&body=${encodeURIComponent(
                                                        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\nCompany: ${formData.company || "N/A"}\nService: ${formData.service}\nBudget: ${formData.budget || "N/A"}\n\nProject Details:\n${formData.description}`
                                                    )}`}
                                                    className="inline-flex items-center gap-1.5 text-[#075BFA] font-bold hover:underline w-fit"
                                                >
                                                    <span>hello@nisschay.com</span>
                                                    <FiArrowRight className="w-3.5 h-3.5" />
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

        </div>
    );
}
