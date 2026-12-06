"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { 
    FiArrowRight, 
    FiCheck, 
    FiBookOpen, 
    FiCpu, 
    FiFileText, 
    FiPrinter
} from "react-icons/fi";
import { Caveat } from "next/font/google";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const caveat = Caveat({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

// =========================================================================
// PROJECT DATA (EXACTLY 3 PROJECTS AS SPECIFIED)
// =========================================================================
interface ProjectData {
    number: string;
    stepLabel: string;
    category: string;
    title: string;
    subheading: string;
    description: string;
    seoTerms: string[];
    tech: string[];
    serviceLink: string;
    serviceName: string;
}

const PROJECTS: ProjectData[] = [
    {
        number: "01/03",
        stepLabel: "01 Healthcare",
        category: "Healthcare Software",
        title: "Healthcare Management System",
        subheading: "A smarter way to manage healthcare operations.",
        description: "Explore a hospital and clinic management software solution designed to streamline patient records, appointments, doctor schedules, billing and administrative workflows.",
        seoTerms: ["Hospital Management Software", "Clinic Management System", "Patient Management Software"],
        tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "PostgreSQL"],
        serviceLink: "/services?service=custom-software#service-breakdown",
        serviceName: "Custom Software Development",
    },
    {
        number: "02/03",
        stepLabel: "02 Education",
        category: "Education Software",
        title: "School & College Management System",
        subheading: "Simplifying education administration.",
        description: "Discover a school and college management software solution designed to organize student information, attendance, fee records, examinations and academic administration.",
        seoTerms: ["School ERP Software", "College Management System", "Student Information System"],
        tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Docker"],
        serviceLink: "/services?service=web-saas#service-breakdown",
        serviceName: "Web & Enterprise SaaS",
    },
    {
        number: "03/03",
        stepLabel: "03 AI & Automation",
        category: "AI & Automation",
        title: "AI-Powered Client Management & Automation",
        subheading: "Turn conversations into organized business workflows.",
        description: "Explore an intelligent client management solution combining lead tracking, customer communication, AI chatbots and automated workflows to reduce repetitive business tasks.",
        seoTerms: ["AI Client Management", "AI Chatbot Development", "WhatsApp Automation", "Business Process Automation"],
        tech: ["FastAPI", "Python", "Next.js 16", "Meta WhatsApp API", "Llama 3 / Gemini"],
        serviceLink: "/services?service=ai-automation#service-breakdown",
        serviceName: "AI Automation Services",
    },
];

// =========================================================================
// MOCKUP 1: HEALTHCARE MANAGEMENT SYSTEM (LIVE ANIMATED CLINIC/HOSPITAL ERP)
// =========================================================================
function HealthcareDashboardMockup() {
    const prefersReducedMotion = useReducedMotion();
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion) return;
        const timer = setInterval(() => {
            setStep((s) => (s + 1) % 4);
        }, 1600);
        return () => clearInterval(timer);
    }, [prefersReducedMotion]);

    const consultDone = step >= 2;
    const rxSent = step >= 2;
    const billing = step >= 3 ? "₹69,250" : "₹68,450";
    const completedCount = step >= 2 ? 35 : 34;

    return (
        <div className="w-full h-full bg-[#081226] text-slate-200 rounded-2xl border border-slate-800/80 shadow-2xl flex flex-col overflow-hidden text-[11px] font-sans select-none">
            {/* Window Chrome */}
            <div className="bg-[#0b1730] px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-2">nisschay.health/clinic/opd-dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 text-[10px] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live OPD Active
                    </span>
                </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-[#0d1b38]/60 border-b border-slate-800/60">
                <div className="bg-[#112347]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Appointments</div>
                    <div className="text-base font-bold text-white leading-tight transition-all duration-300">
                        {step >= 1 ? 49 : 48} <span className="text-[9px] font-normal text-emerald-400">+12%</span>
                    </div>
                </div>
                <div className="bg-[#112347]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">OPD Queue</div>
                    <div className="text-base font-bold text-amber-300 leading-tight transition-all duration-300">
                        {consultDone ? 13 : 14} <span className="text-[9px] font-normal text-slate-400">Waiting</span>
                    </div>
                </div>
                <div className="bg-[#112347]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Completed</div>
                    <div className="text-base font-bold text-emerald-400 leading-tight transition-all duration-300">
                        {completedCount} <span className="text-[9px] font-normal text-slate-400">Consults</span>
                    </div>
                </div>
                <div className="bg-[#112347]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Billing Today</div>
                    <div className="text-base font-bold text-blue-400 leading-tight transition-all duration-300">{billing}</div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-3 grid grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live Patient Queue & Doctor Allocation */}
                <div className="col-span-7 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span className="font-mono text-slate-300">ACTIVE OPD PATIENT QUEUE</span>
                        <span className="text-blue-400">Token #12 to #26</span>
                    </div>

                    {/* Patient Cards */}
                    <div className="space-y-1.5 overflow-hidden">
                        {/* Patient 1 */}
                        <div className={`p-2.5 rounded-lg border flex items-center justify-between transition-all duration-500 ${
                            consultDone
                                ? "bg-[#0f1f3d]/40 border-slate-800/80 opacity-75"
                                : "bg-[#142852]/80 border-blue-500/50 shadow-[0_0_16px_rgba(59,130,246,0.15)]"
                        }`}>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center text-[10px]">
                                    #12
                                </div>
                                <div>
                                    <div className="font-bold text-white text-[11px] leading-tight">Rahul Sharma (38/M)</div>
                                    <div className="text-[9px] text-slate-400">Dr. Aditi Rao • General OPD • 10:30 AM</div>
                                </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded border text-[9px] font-medium transition-all duration-300 ${
                                consultDone
                                    ? "bg-slate-700/40 text-emerald-300 border-emerald-500/30"
                                    : "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                            }`}>
                                {consultDone ? "Done ✓" : "In Consult"}
                            </span>
                        </div>

                        {/* Patient 2 */}
                        <div className={`p-2.5 rounded-lg border flex items-center justify-between transition-all duration-500 ${
                            consultDone
                                ? "bg-[#142852]/80 border-blue-500/50 shadow-[0_0_16px_rgba(59,130,246,0.15)]"
                                : "bg-[#0f1f3d]/60 border-slate-800"
                        }`}>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-[10px]">
                                    #13
                                </div>
                                <div>
                                    <div className="font-bold text-slate-200 text-[11px] leading-tight">Pooja Verma (29/F)</div>
                                    <div className="text-[9px] text-slate-400">Dr. K. Mehta • Pediatrics • 10:45 AM</div>
                                </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded border text-[9px] font-medium transition-all duration-300 ${
                                consultDone
                                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                    : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            }`}>
                                {consultDone ? "In Consult" : "Next"}
                            </span>
                        </div>

                        {/* Patient 3 */}
                        <div className="p-2.5 rounded-lg bg-[#0f1f3d]/40 border border-slate-800/80 flex items-center justify-between transition-all duration-500">
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-slate-700/40 text-slate-300 font-bold flex items-center justify-center text-[10px]">
                                    #14
                                </div>
                                <div>
                                    <div className="font-bold text-slate-300 text-[11px] leading-tight">Anil Deshmukh (54/M)</div>
                                    <div className="text-[9px] text-slate-400">Dr. Aditi Rao • Vitals Recorded • 11:00 AM</div>
                                </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[9px] transition-all duration-300 ${
                                step >= 3
                                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                    : "bg-slate-700/30 text-slate-400"
                            }`}>
                                {step >= 3 ? "Next" : "Waiting"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right: Live Digital Doctor Prescription Notepad */}
                <div className="col-span-5 flex flex-col bg-[#0f2142]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
                    <div>
                        <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5 mb-2">
                            <div className="flex items-center gap-1.5">
                                <FiFileText className="text-blue-400 w-3.5 h-3.5" />
                                <span className="font-bold text-white text-[10px]">Doctor&apos;s Prescription</span>
                            </div>
                            <span className="text-[9px] text-slate-400 font-mono">
                                {consultDone ? "OPD-103" : "OPD-102"}
                            </span>
                        </div>

                        {/* Vitals Summary */}
                        <div className="grid grid-cols-3 gap-1 bg-[#09152b] p-1.5 rounded border border-slate-800 mb-2 text-center text-[8.5px]">
                            <div><span className="text-slate-400">BP:</span> <span className="font-bold text-white">120/80</span></div>
                            <div><span className="text-slate-400">SpO2:</span> <span className="font-bold text-emerald-400">99%</span></div>
                            <div><span className="text-slate-400">Pulse:</span> <span className="font-bold text-white">74 bpm</span></div>
                        </div>

                        {/* Live Typing Medicines List */}
                        <div className="space-y-1 text-[9.5px]">
                            <div className="flex justify-between items-center text-slate-200 transition-opacity duration-300 opacity-100">
                                <span>1. Amoxicillin 500mg</span>
                                <span className="text-blue-300 font-mono text-[8.5px]">1-0-1 • 5d</span>
                            </div>
                            <div className={`flex justify-between items-center text-slate-200 transition-all duration-300 ${step >= 1 ? "opacity-100 translate-y-0" : "opacity-35"}`}>
                                <span>2. Paracetamol 650mg</span>
                                <span className="text-blue-300 font-mono text-[8.5px]">SOS • 3d</span>
                            </div>
                            <div className={`flex justify-between items-center text-slate-200 transition-all duration-300 ${step >= 1 ? "opacity-100 translate-y-0" : "opacity-20"}`}>
                                <span>3. Cetirizine 10mg</span>
                                <span className="text-blue-300 font-mono text-[8.5px]">0-0-1 • 5d</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="pt-2 border-t border-slate-700/60 flex gap-1.5">
                        <button className="flex-1 py-1 rounded bg-blue-600 text-white font-medium text-[9px] flex items-center justify-center gap-1">
                            <FiPrinter className="w-3 h-3" /> Print Rx
                        </button>
                        <button className={`flex-1 py-1 rounded font-medium text-[9px] flex items-center justify-center gap-1 transition-all duration-300 ${
                            rxSent
                                ? "bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                                : "bg-emerald-600/80 text-white"
                        }`}>
                            {rxSent ? "✓ Rx Sent" : "WhatsApp"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Status Ticker */}
            <div className="bg-[#0b1730] px-3 py-1.5 border-t border-slate-800/70 flex items-center justify-between text-[9px] text-slate-400">
                <span>Bed Occupancy: 82% (28/34)</span>
                <span className="text-slate-400 font-mono">ICD-10 Coded • NABH Audit Ready</span>
            </div>
        </div>
    );
}

// =========================================================================
// MOCKUP 2: SCHOOL & COLLEGE MANAGEMENT SYSTEM (LIVE ANIMATED CAMPUS ERP)
// =========================================================================
function EducationDashboardMockup() {
    const prefersReducedMotion = useReducedMotion();
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion) return;
        const timer = setInterval(() => {
            setStep((s) => (s + 1) % 4);
        }, 1600);
        return () => clearInterval(timer);
    }, [prefersReducedMotion]);

    return (
        <div className="w-full h-full bg-[#0d1627] text-slate-200 rounded-2xl border border-slate-800/80 shadow-2xl flex flex-col overflow-hidden text-[11px] font-sans select-none">
            {/* Window Chrome */}
            <div className="bg-[#121f36] px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-2">nisschay.edu/campus/academic-hub</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800/50 text-[10px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                    Academic Year 2026-27
                </span>
            </div>

            {/* Metrics Header */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-[#15233d]/50 border-b border-slate-800/60">
                <div className="bg-[#192b4a]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Total Students</div>
                    <div className="text-base font-bold text-white leading-tight">2,840</div>
                </div>
                <div className="bg-[#192b4a]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Today Attendance</div>
                    <div className="text-base font-bold text-emerald-400 leading-tight transition-all duration-300">
                        {step >= 3 ? "96.8%" : "96.4%"}
                    </div>
                </div>
                <div className="bg-[#192b4a]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Fee Collection</div>
                    <div className="text-base font-bold text-blue-400 leading-tight">
                        {step >= 2 ? "₹43.1L" : "₹42.8L"} <span className="text-[9px] font-normal text-slate-400">(91%)</span>
                    </div>
                </div>
                <div className="bg-[#192b4a]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Faculty</div>
                    <div className="text-base font-bold text-white leading-tight">142 <span className="text-[9px] font-normal text-emerald-400">Active</span></div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-3 grid grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live Scanning Student Registry */}
                <div className="col-span-7 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span className="font-mono text-slate-300">STUDENT DIRECTORY &amp; ATTENDANCE</span>
                        <span className="text-indigo-400">Class 10-A (Term 2)</span>
                    </div>

                    <div className="space-y-1.5 relative">
                        {/* Student 1 */}
                        <div className={`p-2.5 rounded-lg border flex items-center justify-between transition-all duration-500 ${
                            step === 0
                                ? "bg-[#1a2f52] border-indigo-400/60 shadow-[0_0_14px_rgba(99,102,241,0.2)]"
                                : "bg-[#162744]/70 border-slate-700/60"
                        }`}>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-[10px]">
                                    #14
                                </div>
                                <div>
                                    <div className="font-bold text-white text-[11px] leading-tight">Aarav Patel</div>
                                    <div className="text-[9px] text-slate-400">Roll #14 • Attendance: 98.2%</div>
                                </div>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-medium">
                                Fee Paid ✓
                            </span>
                        </div>

                        {/* Student 2 */}
                        <div className={`p-2.5 rounded-lg border flex items-center justify-between transition-all duration-500 ${
                            step === 1
                                ? "bg-[#1a2f52] border-indigo-400/60 shadow-[0_0_14px_rgba(99,102,241,0.2)]"
                                : "bg-[#162744]/70 border-slate-700/60"
                        }`}>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center text-[10px]">
                                    #15
                                </div>
                                <div>
                                    <div className="font-bold text-white text-[11px] leading-tight">Diya Sengupta</div>
                                    <div className="text-[9px] text-slate-400">Roll #15 • Attendance: 96.0%</div>
                                </div>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-medium">
                                Fee Paid ✓
                            </span>
                        </div>

                        {/* Student 3 */}
                        <div className={`p-2.5 rounded-lg border flex items-center justify-between transition-all duration-500 ${
                            step === 2
                                ? "bg-[#1a2f52] border-amber-400/60 shadow-[0_0_14px_rgba(245,158,11,0.18)]"
                                : "bg-[#162744]/40 border-slate-800"
                        }`}>
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-slate-700/40 text-slate-400 font-bold flex items-center justify-center text-[10px]">
                                    #16
                                </div>
                                <div>
                                    <div className="font-bold text-slate-300 text-[11px] leading-tight">Rohan Nair</div>
                                    <div className="text-[9px] text-slate-400">Roll #16 • Attendance: 91.5%</div>
                                </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded border text-[9px] font-medium transition-all duration-300 ${
                                step >= 2
                                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                    : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            }`}>
                                {step >= 2 ? "Notice Sent ✓" : "Term 2 Due"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right: Examinations & Fee Tracking */}
                <div className="col-span-5 flex flex-col bg-[#14233e]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
                    <div>
                        <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5 mb-2">
                            <div className="flex items-center gap-1.5">
                                <FiBookOpen className="text-indigo-400 w-3.5 h-3.5" />
                                <span className="font-bold text-white text-[10px]">Exam &amp; Report Cards</span>
                            </div>
                            <span className="text-[9px] text-emerald-400 font-mono">Grade 10</span>
                        </div>

                        {/* Schedule Items */}
                        <div className="space-y-1.5 mb-2 text-[9px]">
                            <div className="p-1.5 rounded bg-[#0e192c] border border-slate-800 flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-slate-200">Mathematics Term 2</div>
                                    <div className="text-[8px] text-slate-400">Room 302 • 10:00 AM</div>
                                </div>
                                <span className={`px-1.5 py-0.5 rounded font-mono text-[8px] transition-all duration-300 ${
                                    step >= 3 ? "bg-emerald-500/20 text-emerald-300" : "bg-blue-500/20 text-blue-300"
                                }`}>
                                    {step >= 3 ? "Graded ✓" : "Scheduled"}
                                </span>
                            </div>

                            <div className="p-1.5 rounded bg-[#0e192c] border border-slate-800 flex justify-between items-center">
                                <div>
                                    <div className="font-bold text-slate-200">Physics Practical</div>
                                    <div className="text-[8px] text-slate-400">Science Lab 2 • 02:00 PM</div>
                                </div>
                                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px]">Completed</span>
                            </div>
                        </div>

                        <div className="text-[8.5px] text-slate-400 bg-[#0d1626] p-1.5 rounded border border-slate-800/80">
                            Parent Notification Sync: <span className="text-emerald-400 font-semibold">{step >= 2 ? "99.1%" : "98.2%"} Delivered (SMS &amp; WhatsApp)</span>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-slate-700/60">
                        <button className={`w-full py-1 rounded font-medium text-[9px] flex items-center justify-center gap-1 transition-all duration-300 ${
                            step === 3
                                ? "bg-emerald-600 text-white shadow-[0_0_12px_rgba(16,185,129,0.35)]"
                                : "bg-indigo-600 text-white"
                        }`}>
                            {step === 3 ? "✓ 2,840 Report Cards Published" : "Generate Term Report Cards"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Status Ticker */}
            <div className="bg-[#121f36] px-3 py-1.5 border-t border-slate-800/70 flex items-center justify-between text-[9px] text-slate-400">
                <span>Biometric Machine Sync: 08:30 AM (Online)</span>
                <span className="text-slate-400 font-mono">CBCS Grading • NEP 2020 Compliant</span>
            </div>
        </div>
    );
}

// =========================================================================
// MOCKUP 3: AI-POWERED CLIENT MANAGEMENT & AUTOMATION (LIVE WHATSAPP CRM)
// =========================================================================
function AIAutomationDashboardMockup() {
    const prefersReducedMotion = useReducedMotion();
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion) return;
        const timer = setInterval(() => {
            setStep((s) => (s + 1) % 4);
        }, 1600);
        return () => clearInterval(timer);
    }, [prefersReducedMotion]);

    return (
        <div className="w-full h-full bg-[#0a141a] text-slate-200 rounded-2xl border border-slate-800/80 shadow-2xl flex flex-col overflow-hidden text-[11px] font-sans select-none">
            {/* Window Chrome */}
            <div className="bg-[#121e24] px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-2">nisschay.ai/workspace/whatsapp-cloud</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 text-[10px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    WhatsApp Cloud API v21.0
                </span>
            </div>

            {/* Metrics Header */}
            <div className="grid grid-cols-4 gap-2 p-3 bg-[#16252d]/60 border-b border-slate-800/60">
                <div className="bg-[#1a2c35]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Auto Quotes Sent</div>
                    <div className="text-base font-bold text-white leading-tight transition-all duration-300">
                        {step >= 2 ? "1,241" : "1,240"}
                    </div>
                </div>
                <div className="bg-[#1a2c35]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Response Time</div>
                    <div className="text-base font-bold text-emerald-400 leading-tight">&lt; 1.8s</div>
                </div>
                <div className="bg-[#1a2c35]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Confirmed Bookings</div>
                    <div className="text-base font-bold text-blue-400 leading-tight transition-all duration-300">
                        {step >= 3 ? 319 : 318} <span className="text-[9px] font-normal text-emerald-400">Closed</span>
                    </div>
                </div>
                <div className="bg-[#1a2c35]/50 p-2 rounded-lg border border-slate-700/40">
                    <div className="text-[9px] text-slate-400 uppercase font-mono">Automation Rate</div>
                    <div className="text-base font-bold text-emerald-400 leading-tight">94.2%</div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-3 grid grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live WhatsApp AI Chat Simulation */}
                <div className="col-span-7 flex flex-col bg-[#0b141a] rounded-xl border border-slate-800 overflow-hidden">
                    {/* Chat Header */}
                    <div className="bg-[#202c33] px-3 py-1.5 flex items-center justify-between border-b border-slate-800">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white text-[10px] font-bold">
                                N
                            </div>
                            <div>
                                <div className="font-bold text-white text-[10px] leading-tight">Vikram Rao (Lead #418)</div>
                                <div className="text-[8px] text-emerald-400">
                                    {step === 0 ? "AI drafting quote..." : "WhatsApp Verified Client"}
                                </div>
                            </div>
                        </div>
                        <span className="text-[8px] font-mono text-slate-400">Automated Pipeline</span>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-2.5 space-y-2 overflow-hidden flex flex-col justify-end text-[9.5px]">
                        {/* User Message */}
                        <div className="self-start max-w-[85%] bg-[#202c33] text-slate-200 p-2 rounded-lg rounded-tl-none border border-slate-700/40">
                            Hi! I need pricing for a commercial shoot on Dec 14th. Do you have slots open?
                            <span className="block text-[7.5px] text-slate-400 text-right mt-0.5">10:42 AM</span>
                        </div>

                        {/* Bot AI Message */}
                        <div className={`self-end max-w-[85%] bg-[#005c4b] text-white p-2 rounded-lg rounded-tr-none transition-all duration-400 ${
                            step >= 1 ? "opacity-100 translate-y-0" : "opacity-30 translate-y-1"
                        }`}>
                            {step === 0 ? (
                                <span className="italic text-emerald-200">Checking Dec 14th calendar &amp; calculating quote...</span>
                            ) : (
                                <>
                                    Hi Vikram! 👋 Yes, Dec 14th is available. Generating your tailored quote now:
                                    <span className="block text-[7.5px] text-emerald-200 text-right mt-0.5">10:42 AM</span>
                                </>
                            )}
                        </div>

                        {/* Bot PDF Card */}
                        <div className={`self-end max-w-[88%] bg-[#005c4b] text-white p-2 rounded-lg border border-emerald-400/30 space-y-1 transition-all duration-400 ${
                            step >= 2 ? "opacity-100 translate-y-0" : "opacity-15 translate-y-2"
                        }`}>
                            <div className="flex items-center gap-2 bg-[#024a3c] p-1.5 rounded">
                                <FiFileText className="text-emerald-300 w-4 h-4 shrink-0" />
                                <div className="overflow-hidden">
                                    <div className="font-bold text-[9px] truncate">QT-2026-0418_v1.pdf</div>
                                    <div className="text-[7.5px] text-emerald-200">A4 Itemized Quote • ₹85,000</div>
                                </div>
                            </div>
                            <div className="flex gap-1 pt-0.5">
                                <span className={`flex-1 text-center py-0.5 rounded text-[8px] font-bold transition-all duration-300 ${
                                    step >= 3 ? "bg-emerald-400 text-[#062e24]" : "bg-emerald-600 text-white"
                                }`}>
                                    {step >= 3 ? "✓ Date Locked by Client" : "[ Accept & Lock Date ]"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Lead Pipeline & Calendar Locks */}
                <div className="col-span-5 flex flex-col bg-[#14242c]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
                    <div>
                        <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5 mb-2">
                            <div className="flex items-center gap-1.5">
                                <FiCpu className="text-emerald-400 w-3.5 h-3.5" />
                                <span className="font-bold text-white text-[10px]">AI Pipeline &amp; Calendar</span>
                            </div>
                            <span className="text-[9px] text-emerald-400 font-mono">Autonomous</span>
                        </div>

                        {/* Pipeline stages */}
                        <div className="space-y-1.5 text-[9px]">
                            <div className={`p-1.5 rounded border flex items-center justify-between transition-all duration-300 ${
                                step >= 3
                                    ? "bg-[#0d1f22] border-emerald-500/40"
                                    : "bg-[#0d181e] border-slate-800"
                            }`}>
                                <div>
                                    <div className="font-bold text-slate-200">Dec 14 Slot</div>
                                    <div className="text-[8px] text-slate-400">Lock: Vikram Rao</div>
                                </div>
                                <span className={`px-1.5 py-0.5 rounded text-[8px] transition-all duration-300 ${
                                    step >= 3
                                        ? "bg-blue-500/20 text-blue-300"
                                        : "bg-emerald-500/20 text-emerald-300"
                                }`}>
                                    {step >= 3 ? "Confirmed ✓" : "Quote Sent"}
                                </span>
                            </div>

                            <div className="p-1.5 rounded bg-[#0d181e] border border-slate-800 flex items-center justify-between">
                                <div>
                                    <div className="font-bold text-slate-200">Dec 18 Wedding</div>
                                    <div className="text-[8px] text-slate-400">Deposit: ₹25,000 Received</div>
                                </div>
                                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[8px]">Confirmed ✓</span>
                            </div>
                        </div>

                        <div className="mt-2 text-[8.5px] text-slate-400 bg-[#0d181e] p-1.5 rounded border border-slate-800/80">
                            LLM Engine: <span className="text-emerald-400 font-semibold">Groq Llama-3.3-70b + Gemini Backup</span>
                        </div>
                    </div>

                    <div className="pt-2 border-t border-slate-700/60">
                        <button className="w-full py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-[9px] flex items-center justify-center gap-1">
                            View Active CRM Leads (18)
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Status Ticker */}
            <div className="bg-[#121e24] px-3 py-1.5 border-t border-slate-800/70 flex items-center justify-between text-[9px] text-slate-400">
                <span>Meta Graph API v21.0 • Webhook Uptime 99.98%</span>
                <span className="text-slate-400 font-mono">Zero Meta Charges on Sandbox</span>
            </div>
        </div>
    );
}

// =========================================================================
// MAIN PORTFOLIO PROJECT SHOWCASE COMPONENT (POWERED BY GSAP & SCROLLTRIGGER)
// Separate Cards with Zoom-In / Scale-Down Stack Effect (tasteskill.dev style)
// =========================================================================
export default function WorkSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardRefs = useRef<(HTMLElement | null)[]>([]);
    const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [activeIdx, setActiveIdx] = useState(0);

    const scrollToProject = useCallback((index: number) => {
        const el = cardWrapperRefs.current[index];
        if (el) {
            const offset = 100;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = el.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    }, []);

    useGSAP(
        () => {
            const cards = cardRefs.current;
            const wrappers = cardWrapperRefs.current;
            if (!cards || cards.length === 0) return;

            cards.forEach((card, idx) => {
                if (!card) return;
                const wrapper = wrappers[idx];

                // Update active index on scroll
                if (wrapper) {
                    ScrollTrigger.create({
                        trigger: wrapper,
                        start: "top 60%",
                        end: "bottom 40%",
                        onEnter: () => setActiveIdx(idx),
                        onEnterBack: () => setActiveIdx(idx),
                    });
                }

                // 1. ZOOM-IN EFFECT: As card scrolls in, it zooms up from 0.90 to 1.0 (gets big)
                if (idx > 0) {
                    gsap.fromTo(
                        card,
                        {
                            scale: 0.90,
                            opacity: 0.85,
                            y: 35,
                        },
                        {
                            scale: 1,
                            opacity: 1,
                            y: 0,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 85%",
                                end: "top 35%",
                                scrub: true,
                            },
                        }
                    );
                }

                // 2. SCALE-DOWN EFFECT: As user scrolls to next card, this card shrinks to 0.93 (1st gets small, 2nd gets big)
                if (idx < cards.length - 1) {
                    const nextWrapper = wrappers[idx + 1];
                    if (nextWrapper) {
                        gsap.to(card, {
                            scale: 0.93,
                            opacity: 0.70,
                            transformOrigin: "center center",
                            ease: "power1.inOut",
                            scrollTrigger: {
                                trigger: nextWrapper,
                                start: "top 75%",
                                end: "top 25%",
                                scrub: true,
                            },
                        });
                    }
                }

                // 3. FADE DEEP BACKGROUND: When 3rd card arrives, fade 1st card out so text never clashes
                if (idx < cards.length - 2) {
                    const thirdWrapper = wrappers[idx + 2];
                    if (thirdWrapper) {
                        gsap.to(card, {
                            opacity: 0,
                            scale: 0.88,
                            ease: "power1.inOut",
                            scrollTrigger: {
                                trigger: thirdWrapper,
                                start: "top 70%",
                                end: "top 30%",
                                scrub: true,
                            },
                        });
                    }
                }
            });
        },
        { scope: sectionRef }
    );

    const mockups = [
        <HealthcareDashboardMockup key="mockup-1" />,
        <EducationDashboardMockup key="mockup-2" />,
        <AIAutomationDashboardMockup key="mockup-3" />
    ];

    return (
        <section 
            ref={sectionRef}
            id="selected-work" 
            className="relative w-full bg-transparent text-[#07142F] scroll-mt-20 selection:bg-[#075BFA]/10 selection:text-[#075BFA]"
        >
            {/* Background Texture & Ambient Warmth */}
            <div 
                className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-multiply"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='portfolioGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23portfolioGrain)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "repeat",
                }}
                aria-hidden="true" 
            />

            {/* =============================================================
                1. SECTION INTRODUCTION (MATCHING WEBSITE BRAND CONSISTENCY)
            ============================================================= */}
            <div className="pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-14 px-5 sm:px-8 max-w-5xl mx-auto text-center relative z-10">
                {/* Eyebrow Label with Dual Electric-Blue Lines matching site standard */}
                <div className="inline-flex items-center justify-center gap-2.5 mb-3.5 sm:mb-4">
                    <span className="w-5 sm:w-6 h-[2px] bg-[#075BFA]" aria-hidden="true" />
                    <span className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                        SELECTED PROJECTS
                    </span>
                    <span className="w-5 sm:w-6 h-[2px] bg-[#075BFA]" aria-hidden="true" />
                </div>

                {/* Simple, High-Impact Semantic H2 with Nisschay curved underline accent */}
                <h2 
                    className="font-display font-black text-2xl sm:text-4xl md:text-[42px] lg:text-[46px] text-[#07142F] tracking-tight leading-[1.14] mb-3 sm:mb-3.5"
                >
                    Software built to{" "}
                    <span className="relative inline-block text-[#075BFA] whitespace-nowrap">
                        power your business.
                        {/* Curved Underline Brush Stroke matching brand */}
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

                {/* Subline featuring the word 'Nisschay' in handcrafted Caveat script */}
                <p className={`${caveat.className} text-xl sm:text-2xl md:text-[26px] font-bold text-[#075BFA] mb-3 sm:mb-4 leading-tight`}>
                    Engineered with purpose by Nisschay.
                </p>

                {/* Section Description */}
                <p className="text-slate-600 font-sans text-[14.5px] sm:text-[16px] max-w-2xl mx-auto leading-relaxed font-normal mb-8">
                    Explore selected healthcare, education, and AI automation systems designed and delivered to solve real operational bottlenecks.
                </p>

                {/* Interactive Progress Indicator Tabs Floating Bar (Premium Glassmorphism Effect) */}
                <div className="inline-flex items-center justify-center gap-1.5 p-1.5 rounded-full bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(7,20,47,0.08),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(0,0,0,0.03)] z-40 relative">
                    {PROJECTS.map((proj, idx) => {
                        const isActive = activeIdx === idx;
                        const isCompleted = activeIdx > idx;

                        return (
                            <button
                                key={proj.number}
                                type="button"
                                onClick={() => scrollToProject(idx)}
                                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all duration-300 cursor-pointer ${
                                    isActive 
                                        ? "bg-[#075BFA] text-white shadow-[0_4px_16px_rgba(7,91,250,0.40),inset_0_1px_1px_rgba(255,255,255,0.4)] scale-105" 
                                        : isCompleted 
                                            ? "bg-white/75 backdrop-blur-md text-[#075BFA] border border-[#075BFA]/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] hover:bg-white/95" 
                                            : "bg-transparent text-[#52647E] hover:text-[#07142F] hover:bg-white/45 backdrop-blur-sm"
                                }`}
                            >
                                {isCompleted ? (
                                    <FiCheck className="w-3.5 h-3.5 stroke-[2.5] text-[#075BFA]" />
                                ) : (
                                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white" : "bg-[#075BFA]/50"}`} />
                                )}
                                <span>{proj.stepLabel}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* =============================================================
                2. SEPARATE CARDS WITH SCROLL ZOOM-IN & SCALE-DOWN (TASTESKILL STYLE)
                Each card placed one by one down the scroll with sticky zoom choreography
            ============================================================= */}
            <div className="max-w-6xl mx-auto px-5 sm:px-8 xl:px-10 pb-28 sm:pb-36 relative z-10 space-y-12 sm:space-y-16 lg:space-y-24">
                {PROJECTS.map((project, idx) => (
                    <div
                        key={project.number}
                        ref={(el) => { cardWrapperRefs.current[idx] = el; }}
                        className="sticky top-24 sm:top-28 lg:top-32 w-full"
                        style={{
                            top: `calc(5.5rem + ${idx * 16}px)`,
                            zIndex: 10 + idx * 10,
                        }}
                    >
                        <article
                            ref={(el) => { cardRefs.current[idx] = el; }}
                            className="w-full rounded-[2rem] sm:rounded-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#FAF9F5] to-[#F7F5EE] border border-[#E2D9CC] shadow-[0_20px_50px_-10px_rgba(7,20,47,0.08),0_4px_16px_rgba(7,20,47,0.03)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-9 xl:p-11 gap-8 xl:gap-10 items-center select-none"
                            style={{
                                transformOrigin: "center top",
                                willChange: "transform, opacity",
                            }}
                        >
                            {/* Subtle top specular glass rim */}
                            <span className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-20" aria-hidden="true" />

                            {/* Left Column: Clean Project Details */}
                            <div className="lg:col-span-5 flex flex-col justify-between h-full pr-0 lg:pr-2 py-1 sm:py-2 relative z-10 space-y-6">
                                <div className="space-y-4">
                                    {/* Category Eyebrow: Matches Image 1 */}
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#075BFA]/[0.08] border border-[#075BFA]/20">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#075BFA] animate-pulse" aria-hidden="true" />
                                        <span className="text-[11px] font-mono font-bold tracking-[0.18em] text-[#075BFA] uppercase">
                                            {project.number} &nbsp;•&nbsp; {project.category}
                                        </span>
                                    </div>

                                    {/* Project Title: Clean, Bold, Authoritative */}
                                    <h3 
                                        className="text-2xl sm:text-3xl lg:text-4xl xl:text-[40px] font-black text-[#07142F] tracking-tight leading-[1.10] font-display font-[family-name:var(--font-outfit)]"
                                    >
                                        {project.title}
                                    </h3>

                                    {/* Subheading: Signature Blue Handwritten Script (as shown in Image 1) */}
                                    {project.subheading && (
                                        <p className={`${caveat.className} text-xl sm:text-2xl text-[#075BFA] font-bold tracking-wide -mt-1`}>
                                            {project.subheading}
                                        </p>
                                    )}

                                    {/* Small, Concise Plain-English Explanation */}
                                    <p className="text-[#52647E] text-sm sm:text-base leading-relaxed font-normal max-w-md">
                                        {project.description}
                                    </p>
                                </div>

                                {/* Compact Premium CTA Buttons */}
                                <div className="pt-4 sm:pt-6 border-t border-[#EAE3D6] flex flex-wrap items-center gap-3">
                                    {idx === 0 ? (
                                        <>
                                            <Link
                                                href="/portfolio/healthcare-management-system"
                                                className="group relative inline-flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full bg-[#075BFA] hover:bg-[#0047D6] text-white transition-all duration-300 shadow-[0_4px_14px_rgba(7,91,250,0.32)] hover:shadow-[0_6px_20px_rgba(7,91,250,0.44)] cursor-pointer overflow-hidden border border-white/20 active:scale-[0.98]"
                                            >
                                                <span className="text-xs font-bold tracking-[0.05em] uppercase">
                                                    Read More
                                                </span>
                                                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#075BFA] transition-all duration-300 group-hover:translate-x-0.5">
                                                    <FiArrowRight className="w-3 h-3" />
                                                </span>
                                            </Link>
                                            <Link
                                                href="/contact"
                                                className="group relative inline-flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full bg-white/90 hover:bg-white text-[#07142F] hover:text-[#075BFA] transition-all duration-300 border border-[#D5CDBC] hover:border-[#075BFA]/40 shadow-[0_2px_8px_rgba(7,20,47,0.04)] cursor-pointer overflow-hidden active:scale-[0.98]"
                                            >
                                                <span className="text-xs font-bold tracking-[0.05em] uppercase">
                                                    Book a Demo
                                                </span>
                                                <span className="w-5 h-5 rounded-full bg-[#07142F]/5 flex items-center justify-center text-[#52647E] group-hover:text-[#075BFA] transition-all duration-300 group-hover:translate-x-0.5">
                                                    <FiArrowRight className="w-3 h-3" />
                                                </span>
                                            </Link>
                                        </>
                                    ) : (
                                        <Link
                                            href="/contact"
                                            className="group relative inline-flex items-center gap-2.5 pl-5 pr-3 py-2.5 rounded-full bg-[#075BFA] hover:bg-[#0047D6] text-white transition-all duration-300 shadow-[0_4px_14px_rgba(7,91,250,0.30)] hover:shadow-[0_6px_20px_rgba(7,91,250,0.42)] cursor-pointer overflow-hidden border border-white/20 active:scale-[0.98]"
                                        >
                                            <span className="text-xs font-bold tracking-[0.05em] uppercase">
                                                Book a Demo
                                            </span>
                                            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#075BFA] transition-all duration-300 group-hover:translate-x-0.5">
                                                <FiArrowRight className="w-3 h-3" />
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {/* Right Column: High-Fidelity Interactive Dashboard Visual */}
                            <div className="lg:col-span-7 h-[360px] sm:h-[420px] lg:h-full min-h-[380px] lg:min-h-[460px] relative flex items-center justify-center">
                                <div className="w-full h-full rounded-2xl overflow-hidden bg-[#070E1B] border border-slate-700/60 shadow-[0_20px_50px_-10px_rgba(7,20,47,0.25),0_0_0_1px_rgba(255,255,255,0.06)] relative group">
                                    {/* Subtle top gloss sheen reflection */}
                                    <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none z-10" />
                                    {mockups[idx]}
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

        </section>
    );
}
