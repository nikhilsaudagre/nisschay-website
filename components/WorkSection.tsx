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
import { useReducedMotion } from "framer-motion";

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
            <div className="bg-[#0b1730] px-3 sm:px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="flex gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-1 sm:ml-2 truncate">nisschay.health/clinic/opd-dashboard</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 text-[10px] font-medium whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live OPD Active
                    </span>
                </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#0d1b38]/60 border-b border-slate-800/60">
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
            <div className="flex-1 p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live Patient Queue & Doctor Allocation */}
                <div className="sm:col-span-7 flex flex-col gap-2">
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
                <div className="sm:col-span-5 flex flex-col bg-[#0f2142]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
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
            <div className="bg-[#121f36] px-3 sm:px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="flex gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-1 sm:ml-2 truncate">nisschay.edu/campus/academic-hub</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800/50 text-[10px] font-medium shrink-0 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                    Academic Year 2026-27
                </span>
            </div>

            {/* Metrics Header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#15233d]/50 border-b border-slate-800/60">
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
            <div className="flex-1 p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live Scanning Student Registry */}
                <div className="sm:col-span-7 flex flex-col gap-2">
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
                <div className="sm:col-span-5 flex flex-col bg-[#14233e]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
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
            <div className="bg-[#121e24] px-3 sm:px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="flex gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 ml-1 sm:ml-2 truncate">nisschay.ai/workspace/whatsapp-cloud</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 text-[10px] font-medium shrink-0 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    WhatsApp Cloud API v21.0
                </span>
            </div>

            {/* Metrics Header */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-[#16252d]/60 border-b border-slate-800/60">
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
            <div className="flex-1 p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 overflow-hidden">
                {/* Left: Live WhatsApp AI Chat Simulation */}
                <div className="sm:col-span-7 flex flex-col bg-[#0b141a] rounded-xl border border-slate-800 overflow-hidden">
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
                <div className="sm:col-span-5 flex flex-col bg-[#14242c]/70 rounded-xl border border-slate-700/60 p-2.5 justify-between">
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
            const offset = 92;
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

    useEffect(() => {
        const wrappers = cardWrapperRefs.current.filter(Boolean) as HTMLDivElement[];
        if (wrappers.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = wrappers.indexOf(entry.target as HTMLDivElement);
                        if (idx !== -1) setActiveIdx(idx);
                    }
                });
            },
            { threshold: 0.55 }
        );

        wrappers.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const mockups = [
        <HealthcareDashboardMockup key="mockup-1" />,
        <EducationDashboardMockup key="mockup-2" />,
        <AIAutomationDashboardMockup key="mockup-3" />
    ];

    const renderEditorialTitle = (title: string) => {
        const words = title.split(" ");
        if (words.length <= 1) return title;
        const splitAt = words[1] === "&" ? 2 : 1;
        const lead = words.slice(0, splitAt).join(" ");
        const accent = words.slice(splitAt).join(" ");
        return (
            <>
                {lead} <span className="text-[#0047E8]">{accent}</span>
            </>
        );
    };

    return (
        <section 
            ref={sectionRef}
            id="selected-work" 
            className="relative w-full bg-[#F5F8FF] text-[#07142F] scroll-mt-20 selection:bg-[#075BFA]/10 selection:text-[#075BFA]"
        >
            {/* =============================================================
                1. PROJECT NAVIGATION BAR (PORTFOLIO EDITORIAL SYSTEM)
            ============================================================= */}
            <div className="pt-8 sm:pt-10 pb-5 sm:pb-6 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-200/80">
                <div className="inline-flex items-center gap-3">
                    <span
                        className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                        aria-hidden="true"
                    />
                    <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                    <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                        CASE STUDIES · 01–03
                    </span>
                </div>

                {/* Interactive Progress Indicator Tabs Floating Bar */}
                <div className="inline-flex flex-wrap items-center justify-start sm:justify-center gap-1.5 p-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_28px_rgba(7,20,47,0.05)] z-40 relative">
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
                                        ? "bg-[#075BFA] text-white" 
                                        : isCompleted 
                                            ? "bg-[#EFF6FF] text-[#075BFA] border border-[#075BFA]/20" 
                                            : "bg-transparent text-[#52647E] hover:text-[#07142F] hover:bg-slate-50"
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
                2. FULL-SCREEN CARD SECTIONS (SECTION-OVER-SECTION CURTAIN)
                Each card acts like a full-screen sticky section that cleanly
                covers the previous card on scroll, matching Hero -> Services.
            ============================================================= */}
            <div className="relative w-full">
                {PROJECTS.map((project, idx) => (
                    <React.Fragment key={project.number}>
                        <div
                            ref={(el) => { cardWrapperRefs.current[idx] = el; }}
                            className="md:sticky md:top-0 w-full min-h-screen flex flex-col justify-center bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFF] to-[#F1F6FF] rounded-t-[32px] sm:rounded-t-[44px] border-t border-slate-200/70 shadow-[0_-10px_30px_rgba(7,20,47,0.06)] pt-[88px] sm:pt-[96px] pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 transform-gpu will-change-transform"
                            style={{
                                zIndex: 10 + idx * 10,
                            }}
                        >
                            {/* OUTER FROSTED GLASS BORDER BEZEL (CRISP COOL ICE-BLUE) */}
                            <div
                                ref={(el) => { cardRefs.current[idx] = el; }}
                                className="max-w-[1440px] mx-auto w-full lg:h-[calc(100vh-8rem)] lg:min-h-[540px] lg:max-h-[780px] rounded-[28px] sm:rounded-[34px] p-2.5 sm:p-3 bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-[#075BFA]/20 shadow-[0_14px_38px_-12px_rgba(7,20,47,0.09),0_0_0_1px_rgba(7,91,250,0.14),inset_0_1px_1px_rgba(255,255,255,1)] flex"
                            >
                            {/* INNER FULL EDITORIAL CARD (SOLID #FFFFFF) */}
                            <article className="w-full h-full rounded-[20px] sm:rounded-[24px] bg-white border border-slate-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 p-6 sm:p-8 lg:px-10 lg:py-8 gap-6 lg:gap-10 items-center select-none relative">
                                {/* Subtle top specular rim */}
                                <span
                                    className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#075BFA]/30 to-transparent pointer-events-none z-20"
                                    aria-hidden="true"
                                />

                                {/* Left Column: Hero-Matched Editorial Details */}
                                <div className="lg:col-span-5 flex flex-col justify-between h-full py-1 sm:py-2 relative z-10 space-y-6">
                                    <div className="space-y-5">
                                        {/* Signature Editorial Eyebrow */}
                                        <div className="inline-flex items-center gap-2.5">
                                            <span
                                                className="w-2 h-2 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.12)]"
                                                aria-hidden="true"
                                            />
                                            <span className="h-px w-6 bg-[#075BFA]/40" aria-hidden="true" />
                                            <span className="text-[11px] font-bold tracking-[0.2em] text-[#075BFA] uppercase">
                                                {project.number} · {project.category}
                                            </span>
                                        </div>

                                        {/* Editorial Display Heading */}
                                        <h3 className="text-3xl sm:text-4xl xl:text-[44px] font-black text-[#07142F] tracking-tight leading-[1.07] font-display font-[family-name:var(--font-outfit)]">
                                            {renderEditorialTitle(project.title)}
                                        </h3>

                                        {/* Vertical Accent Copy Block */}
                                        <div className="border-l-2 border-[#075BFA] pl-4 space-y-2 max-w-lg">
                                            {project.subheading && (
                                                <p className="text-[#07142F] font-semibold text-base sm:text-[17px] leading-snug">
                                                    {project.subheading}
                                                </p>
                                            )}
                                            <p className="text-[#52647E] text-sm sm:text-[15px] leading-relaxed font-normal">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* Clean Tech Stack Tags */}
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {project.tech.map((item) => (
                                                <span
                                                    key={item}
                                                    className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/90 text-xs font-medium text-[#52647E]"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Clean Editorial CTA Buttons (No Blue Glow) */}
                                    <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                                        <Link
                                            href={
                                                idx === 0
                                                    ? "/portfolio/healthcare-management-system"
                                                    : idx === 1
                                                    ? "/portfolio/school-college-management-system"
                                                    : "/portfolio/ai-client-management-automation"
                                            }
                                            className="group inline-flex items-center gap-2.5 pl-5 pr-3.5 py-2.5 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white transition-colors duration-200 cursor-pointer active:scale-[0.98]"
                                        >
                                            <span className="text-xs font-bold tracking-[0.06em] uppercase">
                                                Read More
                                            </span>
                                            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#075BFA] transition-all duration-200 group-hover:translate-x-0.5">
                                                <FiArrowRight className="w-3 h-3" />
                                            </span>
                                        </Link>
                                        <Link
                                            href="/contact"
                                            className="group inline-flex items-center gap-2.5 pl-5 pr-3.5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#07142F] hover:text-[#075BFA] transition-colors duration-200 border border-slate-300 hover:border-[#075BFA]/40 cursor-pointer active:scale-[0.98]"
                                        >
                                            <span className="text-xs font-bold tracking-[0.06em] uppercase">
                                                Book a Demo
                                            </span>
                                            <span className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[#52647E] group-hover:text-[#075BFA] transition-all duration-200 group-hover:translate-x-0.5">
                                                <FiArrowRight className="w-3 h-3" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Column: Interactive Dashboard Inside Glass Bezel */}
                                <div className="lg:col-span-7 h-auto sm:h-[420px] lg:h-full rounded-[20px] p-2 bg-slate-900/[0.04] border border-slate-200/80 flex items-center justify-center">
                                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#070E1B] border border-slate-800/80 shadow-[0_24px_50px_-12px_rgba(7,20,47,0.22)] relative group">
                                        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none z-10" />
                                        {mockups[idx]}
                                    </div>
                                </div>
                            </article>
                            </div>
                        </div>
                        {/* Scroll dwell spacer so each pinned card stays comfortably visible before the next glides over */}
                        <div className="hidden md:block h-[55vh] pointer-events-none" aria-hidden="true" />
                    </React.Fragment>
                ))}
            </div>

        </section>
    );
}
