"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiCalendar,
  FiClock,
  FiUsers,
  FiActivity,
  FiCreditCard,
  FiBarChart2,
  FiDatabase,
  FiCpu,
  FiMessageSquare,
  FiShield,
  FiChevronLeft,
  FiChevronRight,
  FiFileText,
  FiHelpCircle,
  FiDownload,
  FiSearch,
  FiPrinter,
  FiShare2,
} from "react-icons/fi";
import {
  HiOutlineSparkles,
  HiOutlineBuildingOffice2,
} from "react-icons/hi2";
import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// =========================================================================
// SECTION DATA
// =========================================================================

const VALUE_PILLS = [
  {
    icon: HiOutlineBuildingOffice2,
    title: "Designed for clinics and hospitals",
    subtitle: "Scalable architecture for single clinics to multi-specialty setups",
  },
  {
    icon: FiCheckCircle,
    title: "Connected workflows across your clinic",
    subtitle: "Front-desk, consultation room, and pharmacy in complete sync",
  },
  {
    icon: FiActivity,
    title: "Real-time patient experience",
    subtitle: "Live token queue, digital prescriptions and WhatsApp updates",
  },
  {
    icon: FiShield,
    title: "Secure, private and scalable",
    subtitle: "Dedicated clinic database with zero third-party data leakage",
  },
];

const CHALLENGES = [
  "Manual phone scheduling leading to double-booked doctor slots",
  "Unpredictable waiting queues causing crowded waiting rooms",
  "Scattered paper files and lost patient consultation histories",
  "Manual, error-prone billing, tax invoices and revenue leakage",
  "Slow post-visit communication and unfulfilled prescription follow-ups",
];

const SOLUTIONS = [
  "Self-service online slot booking with real-time doctor availability",
  "Digital token queue tracking on waiting room screens and mobile phones",
  "Unified electronic medical records (EMR) accessible in 1 click",
  "Fast 3-click POS billing, GST invoicing and instant ledger auditing",
  "Automated WhatsApp confirmations, prescription PDFs & reminder alerts",
];

const FEATURES = [
  {
    id: "slot-booking",
    title: "Live Slot Booking",
    isNew: true,
    icon: FiCalendar,
    tag: "Patient Experience",
    description: "Patients can view available doctor slots in real-time and schedule consultations 24/7 without calling reception.",
    detail: "Prevents double-booking and reduces front-desk call load by up to 70%.",
  },
  {
    id: "token-tracking",
    title: "Token Tracking",
    isNew: true,
    icon: FiActivity,
    tag: "Queue Management",
    description: "Patients receive a unique token number instantly upon arrival and can monitor live waiting queue status from their phones.",
    detail: "Eliminates waiting room crowding and gives patients transparent wait times.",
  },
  {
    id: "patient-management",
    title: "Patient Management",
    isNew: false,
    icon: FiUsers,
    tag: "Core EMR",
    description: "Maintain comprehensive patient profiles, historical diagnoses, past prescriptions, vitals trends and visit logs in one unified file.",
    detail: "Fast ABHA-ready patient indexing with search by phone, name or ID.",
  },
  {
    id: "opd-appointments",
    title: "OPD & Appointments",
    isNew: false,
    icon: FiClock,
    tag: "Daily Operations",
    description: "Seamlessly coordinate walk-in registrations, doctor consultation queues, status toggles (In-Consult, Next, Completed) and rescheduling.",
    detail: "Intuitive kanban and list views tailored for high-volume morning and evening shifts.",
  },
  {
    id: "billing-invoicing",
    title: "Billing & Invoicing",
    isNew: false,
    icon: FiCreditCard,
    tag: "Financials & POS",
    description: "Generate compliant consultation invoices, procedure fees, medicine bills, discounts and track cash/UPI/card payment splits.",
    detail: "Automated daily cashier shift settlement and clear invoice printouts.",
  },
  {
    id: "daily-reports",
    title: "Daily Reports & Export",
    isNew: true,
    icon: FiBarChart2,
    tag: "Analytics",
    description: "One-click generation of daily OPD footfall, doctor-wise consultations, revenue collections and pending dues with instant PDF/Excel export.",
    detail: "Executive oversight for clinic directors and hospital managers with zero manual bookkeeping.",
  },
  {
    id: "database-isolation",
    title: "Personal Database Solution",
    isNew: true,
    icon: FiDatabase,
    tag: "Data Privacy",
    description: "Your clinic operates with complete data isolation and privacy. All patient medical records and financial logs remain solely your property.",
    detail: "Zero vendor lock-in, automated daily encrypted backups, and HIPAA-inspired privacy boundaries.",
  },
  {
    id: "ai-integrated",
    title: "AI Integrated",
    isNew: true,
    icon: FiCpu,
    tag: "Smart Assistance",
    description: "Smart clinical autocomplete, automated diagnosis suggestion templates, drug interaction alerts and quick consultation summaries.",
    detail: "Saves doctors 2 to 3 minutes per consultation, allowing more focus on patient care.",
  },
  {
    id: "whatsapp-connect",
    title: "WhatsApp Connect",
    isNew: true,
    icon: FiMessageSquare,
    tag: "Automation",
    description: "Send automated appointment confirmations, live token updates, digital prescription PDFs and follow-up reminders directly via WhatsApp.",
    detail: "98% open rates compared to SMS, dramatically reducing clinic no-show rates.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Book Slot Online",
    subtitle: "Self-Service",
    icon: FiCalendar,
    description: "Patient or front-desk selects doctor, specialty, date, and preferred morning or evening time slot.",
  },
  {
    step: "02",
    title: "Get Token Number",
    subtitle: "Queue Sync",
    icon: FiActivity,
    description: "Patient receives an automated token number with estimated consultation time and live queue tracking link.",
  },
  {
    step: "03",
    title: "Consultation / OPD",
    subtitle: "Doctor Workspace",
    icon: FiFileText,
    description: "Doctor reviews past medical history, records vitals, types diagnoses, and selects digital prescription medicines.",
  },
  {
    step: "04",
    title: "Billing & Record",
    subtitle: "Fast Checkout",
    icon: FiCreditCard,
    description: "Reception generates final bill, collects UPI or cash payment, updates patient records and issues receipt.",
  },
  {
    step: "05",
    title: "Stay Connected",
    subtitle: "WhatsApp Rx",
    icon: FiMessageSquare,
    description: "Patient receives digital prescription, test instructions, and automated follow-up reminder directly on WhatsApp.",
  },
];

const TEAM_ROLES = [
  {
    role: "Clinic Admin",
    icon: FiShield,
    tag: "Full Governance",
    badgeColor: "bg-blue-50 text-[#075BFA] border-[#075BFA]/20",
    responsibilities: [
      "Oversee entire clinic or hospital operations across all departments",
      "Manage staff, doctors, shift timings, and system permissions",
      "Configure consultation fees, service tariffs, and custom letterheads",
      "Access real-time financial audits, revenue charts, and Excel exports",
      "Audit trail logs for prescriptions, billing edits, and compliance",
    ],
  },
  {
    role: "Doctor",
    icon: FiActivity,
    tag: "Clinical Workspace",
    badgeColor: "bg-emerald-50 text-emerald-600 border-emerald-500/20",
    responsibilities: [
      "View today's patient queue with vital signs pre-recorded by nursing staff",
      "Instant access to patient timeline, previous prescriptions, and lab tests",
      "Fast prescription notepad with one-click medicine dosage templates",
      "Custom advice library, dietary precautions, and follow-up scheduling",
      "One-click digital signature and direct print or WhatsApp prescription dispatch",
    ],
  },
  {
    role: "Receptionist",
    icon: FiUsers,
    tag: "Front Desk & POS",
    badgeColor: "bg-amber-50 text-amber-600 border-amber-500/20",
    responsibilities: [
      "Fast 30-second patient registration with mobile lookup",
      "Issue OPD walk-in tokens and manage doctor time-slot bookings",
      "Call next patient in queue and update room statuses in real-time",
      "Generate itemized consultation and service bills with multiple payment modes",
      "Provide daily cash register reconciliation for management",
    ],
  },
];

// =========================================================================
// HERO INTERACTIVE CLINIC DASHBOARD (RICH CLINICAL TEAL & CRISP WHITE)
// =========================================================================

function HeroClinicDashboard() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "appointments" | "queue">("dashboard");
  const [liveSeconds, setLiveSeconds] = useState(502); // ~8m 22s in consult
  const [callingToken, setCallingToken] = useState<number | null>(null);

  // Live real-time consultation timer ticking every second
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")} min`;
  };

  const handleSimulateCall = (tokenNum: number) => {
    setCallingToken(tokenNum);
    setTimeout(() => {
      setCallingToken(null);
    }, 2500);
  };

  return (
    <div 
      className="w-full h-full text-white p-3 sm:p-5 lg:p-6 flex flex-col justify-between font-sans select-none overflow-hidden"
      style={{ 
        backgroundColor: "#042F2E", 
        background: "linear-gradient(145deg, #042F2E 0%, #064E3B 45%, #083344 100%)", 
        minHeight: "440px" 
      }}
    >
      {/* Top Application Bar */}
      <div 
        className="flex items-center justify-between pb-3 sm:pb-4 border-b gap-2"
        style={{ borderColor: "rgba(20, 184, 166, 0.25)" }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400 shadow-[0_0_10px_#2DD4BF]" />
            </span>
            <span className="text-xs sm:text-sm font-black tracking-tight text-white font-[family-name:var(--font-outfit)]">
              Nisschay HMS
            </span>
          </div>

          {/* Quick navigation pill tabs */}
          <div 
            className="hidden sm:flex items-center gap-1 p-1 rounded-xl border text-[11px]"
            style={{ backgroundColor: "rgba(4, 47, 46, 0.8)", borderColor: "rgba(20, 184, 166, 0.35)" }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === "dashboard" 
                  ? "bg-teal-400 text-teal-950 shadow-sm shadow-teal-400/40" 
                  : "text-teal-200 hover:text-white hover:bg-teal-800/60"
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === "appointments" 
                  ? "bg-teal-400 text-teal-950 shadow-sm shadow-teal-400/40" 
                  : "text-teal-200 hover:text-white hover:bg-teal-800/60"
              }`}
            >
              Appointments (24)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("queue")}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === "queue" 
                  ? "bg-teal-400 text-teal-950 shadow-sm shadow-teal-400/40" 
                  : "text-teal-200 hover:text-white hover:bg-teal-800/60"
              }`}
            >
              OPD Queue (09)
            </button>
          </div>
        </div>

        {/* Right branch / profile selector */}
        <div className="flex items-center gap-2.5">
          <div 
            className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] text-teal-100 font-medium"
            style={{ backgroundColor: "rgba(4, 47, 46, 0.9)", borderColor: "rgba(20, 184, 166, 0.4)" }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>City Clinic (Main Branch)</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-teal-400 text-teal-950 text-[11px] font-black flex items-center justify-center border border-teal-200 shadow-sm">
            DR
          </div>
        </div>
      </div>

      {/* Main Header inside Dashboard */}
      <div className="py-2.5 sm:py-3 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm sm:text-base font-black text-white tracking-tight">Clinic Operations Console</h4>
            <span 
              className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border"
              style={{ backgroundColor: "rgba(20, 184, 166, 0.2)", borderColor: "rgba(20, 184, 166, 0.4)", color: "#5EEAD4" }}
            >
              Active Shift
            </span>
          </div>
          <p className="text-[11px] text-teal-200/80 hidden sm:block">Real-time outpatient flow, automated token calling & billing synchronization.</p>
        </div>
        <div className="flex items-center gap-2">
          <span 
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold shadow-sm"
            style={{ backgroundColor: "rgba(6, 78, 59, 0.8)", borderColor: "rgba(16, 185, 129, 0.4)", color: "#6EE7B7" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live OPD Sync
          </span>
        </div>
      </div>

      {/* 4 Metric KPI Cards (Balanced Teal & White Symphony) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-3">
        {/* Card 1: Appointments (Crisp White Card) */}
        <div className="p-3 rounded-2xl bg-white text-slate-900 border border-teal-100 shadow-[0_4px_14px_rgba(4,47,46,0.15)] hover:border-teal-300 transition-all">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-semibold">Today&apos;s Appointments</span>
            <div className="w-6 h-6 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
              <FiCalendar className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">24</div>
            <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded">
              +12% today
            </span>
          </div>
        </div>

        {/* Card 2: OPD Queue (Rich Teal Card) */}
        <div 
          className="p-3 rounded-2xl border shadow-[0_4px_14px_rgba(4,47,46,0.2)] hover:border-teal-300 transition-all text-white"
          style={{ backgroundColor: "#0B4D48", borderColor: "rgba(20, 184, 166, 0.45)" }}
        >
          <div className="flex items-center justify-between text-[11px] text-teal-100 mb-1">
            <span className="font-semibold">Live OPD Queue</span>
            <div className="w-6 h-6 rounded-lg bg-teal-400 text-teal-950 flex items-center justify-center font-bold shadow-xs">
              <FiUsers className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl sm:text-2xl font-black text-amber-300 tracking-tight">09</div>
            <span className="text-[10px] font-mono font-bold text-teal-200 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-ping" />
              03 in consult
            </span>
          </div>
        </div>

        {/* Card 3: Consultations (Crisp White Card) */}
        <div className="p-3 rounded-2xl bg-white text-slate-900 border border-teal-100 shadow-[0_4px_14px_rgba(4,47,46,0.15)] hover:border-teal-300 transition-all">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-semibold">Completed Consults</span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <FiActivity className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">17</div>
            <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              ✓ 71% done
            </span>
          </div>
        </div>

        {/* Card 4: Billing (Vibrant Teal Gradient Card) */}
        <div className="p-3 rounded-2xl bg-gradient-to-br from-teal-500 via-teal-600 to-teal-800 text-white shadow-[0_4px_16px_rgba(20,184,166,0.30)] border border-teal-300/30">
          <div className="flex items-center justify-between text-[11px] text-teal-100 mb-1">
            <span className="font-semibold">Today&apos;s Billing</span>
            <div className="w-6 h-6 rounded-lg bg-white/20 text-white flex items-center justify-center font-bold">
              <FiCreditCard className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl sm:text-2xl font-black text-white tracking-tight">₹28,450</div>
            <span className="text-[10px] font-mono text-teal-200">
              UPI • Cash
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Today's Appointments (White) & Live OPD Queue (Teal) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1 min-h-[190px]">
        {/* Left: Today's Appointments Table (Crisp White Container) */}
        <div className="md:col-span-7 p-3.5 rounded-2xl bg-white text-slate-900 border border-teal-100 shadow-[0_4px_16px_rgba(4,47,46,0.15)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-600" />
              <span className="text-xs font-bold text-slate-900">Today&apos;s Appointments</span>
            </div>
            <span className="text-[10px] text-teal-700 font-bold hover:underline cursor-pointer">
              Schedule Overview →
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            {[
              { time: "10:00 AM", name: "Rahul Deshmukh", type: "General Consultation", status: "In-Room", badge: "bg-teal-50 text-teal-800 border-teal-200" },
              { time: "10:30 AM", name: "Pooja Patil", type: "Follow-up Review", status: "Waiting", badge: "bg-amber-50 text-amber-700 border-amber-200" },
              { time: "11:15 AM", name: "Amit Sharma", type: "Cardiology Check", status: "Confirmed", badge: "bg-slate-50 text-slate-700 border-slate-200" },
              { time: "12:00 PM", name: "Sneha Kale", type: "Pediatric Review", status: "Confirmed", badge: "bg-slate-50 text-slate-700 border-slate-200" },
            ].map((apt, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between p-2 rounded-xl bg-slate-50/90 hover:bg-teal-50/60 border border-slate-100 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-mono font-bold text-teal-800 bg-white px-2 py-0.5 rounded border border-teal-200/80">
                    {apt.time}
                  </span>
                  <div>
                    <span className="font-bold text-slate-900 block leading-tight">{apt.name}</span>
                    <span className="text-[10px] text-slate-500">{apt.type}</span>
                  </div>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${apt.badge}`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: OPD Queue (Rich Teal Container with Live Real-Time Ticking Effects) */}
        <div 
          className="md:col-span-5 p-3.5 rounded-2xl border shadow-[0_4px_16px_rgba(4,47,46,0.20)] flex flex-col justify-between text-white"
          style={{ backgroundColor: "#063A36", borderColor: "rgba(20, 184, 166, 0.45)" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              <span className="text-xs font-bold text-white">Live OPD Queue</span>
            </div>
            <span className="text-[10px] text-teal-200 font-mono font-bold">Token #12 to #20</span>
          </div>

          <div className="space-y-1.5 text-xs">
            {/* Live Token 12: In Consultation with Glowing Teal Box & Live Ticking Clock */}
            <div 
              className="p-2 rounded-xl border shadow-sm"
              style={{ backgroundColor: "#0C504A", borderColor: "#2DD4BF" }}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-lg bg-teal-400 text-teal-950 font-mono font-black text-[11px] shadow-xs">
                    #12
                  </span>
                  <span className="font-bold text-white">Rahul Deshmukh</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-950 bg-teal-200 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
                  In Consult
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-teal-200 font-mono pl-8">
                <span>Room 02 • Dr. Rao</span>
                <span className="font-bold text-white bg-teal-900/90 px-2 py-0.5 rounded border border-teal-400/40">
                  ⏱ {formatTimer(liveSeconds)}
                </span>
              </div>
            </div>

            {/* Live Token 13: Next in Queue with Interactive Call Button */}
            <div 
              className={`p-2 rounded-xl transition-all border ${
                callingToken === 13 
                  ? "bg-amber-400/20 border-amber-300 ring-2 ring-amber-300" 
                  : "border-teal-500/30"
              }`}
              style={{ backgroundColor: callingToken === 13 ? "rgba(245, 158, 11, 0.25)" : "rgba(4, 47, 46, 0.7)" }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-mono font-black text-[11px]">
                    #13
                  </span>
                  <div>
                    <span className="font-bold text-white block leading-tight">Pooja Patil</span>
                    <span className="text-[10px] text-teal-200 font-medium">Dr. K. Mehta • Pediatrics</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleSimulateCall(13)}
                  className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-bold text-[10px] transition-all cursor-pointer shadow-xs"
                >
                  {callingToken === 13 ? "🔔 Calling..." : "Call Next"}
                </button>
              </div>
            </div>

            {/* Waiting Tokens */}
            <div 
              className="flex items-center justify-between p-2 rounded-xl border"
              style={{ backgroundColor: "rgba(4, 47, 46, 0.5)", borderColor: "rgba(20, 184, 166, 0.2)" }}
            >
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-teal-900/80 text-teal-200 font-mono font-bold text-[10px]">
                  #14
                </span>
                <span className="font-medium text-teal-100">Amit Sharma</span>
              </div>
              <span className="text-[10px] font-mono text-teal-300/80">Wait ~12 min</span>
            </div>

            <div 
              className="flex items-center justify-between p-2 rounded-xl border"
              style={{ backgroundColor: "rgba(4, 47, 46, 0.5)", borderColor: "rgba(20, 184, 166, 0.2)" }}
            >
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-teal-900/80 text-teal-200 font-mono font-bold text-[10px]">
                  #15
                </span>
                <span className="font-medium text-teal-100">Sneha Kale</span>
              </div>
              <span className="text-[10px] font-mono text-teal-300/80">Wait ~20 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// SECTION 05: PRODUCT EXPERIENCE STAGE (EXACT 4-CARD STAGE FROM REFERENCE)
// =========================================================================

function ProductExperienceStage() {
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [bookedSuccess, setBookedSuccess] = useState(false);

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    setBookedSuccess(true);
    setTimeout(() => setBookedSuccess(false), 3000);
  };

  return (
    <div className="relative select-none">
      {/* 3-Column Flexible Stage with Exact Proportions matching Reference */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch w-full">
        
        {/* 1. Left Card: Online Slot Booking (as in reference image) */}
        <div 
          className="p-5 sm:p-6 rounded-[2rem] bg-white border border-slate-200 shadow-[0_12px_36px_rgba(7,20,47,0.06)] flex flex-col justify-between"
          style={{ flex: "1 1 280px", minWidth: 0 }}
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#075BFA]" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#075BFA] font-bold">
                Online Slot Booking
              </span>
            </div>

            <h4 className="text-base sm:text-lg font-black text-[#07142F] tracking-tight mb-4">
              Book an Appointment
            </h4>

            <form onSubmit={handleBookSlot} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[11px] text-[#52647E] font-medium mb-1">Select Doctor</label>
                <select className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-[#07142F] font-medium focus:outline-none focus:border-[#075BFA]">
                  <option>Dr. Amit Mehta (General Physician)</option>
                  <option>Dr. Aditi Rao (Cardiology)</option>
                  <option>Dr. K. Mehta (Pediatrics)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-[#52647E] font-medium mb-1">Select Date</label>
                <select className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-[#07142F] font-medium focus:outline-none focus:border-[#075BFA]">
                  <option>19 Nov 2026 (Today)</option>
                  <option>20 Nov 2026 (Tomorrow)</option>
                  <option>21 Nov 2026</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-[#52647E] font-medium mb-1.5">Select Time Slot</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {["10:00 AM", "10:30 AM", "11:00 AM"].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        selectedSlot === slot
                          ? "bg-[#075BFA] text-white shadow-sm"
                          : "bg-slate-100 hover:bg-slate-200 text-[#07142F]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 rounded-xl bg-[#075BFA] hover:bg-[#0047D6] text-white font-bold text-xs transition-all shadow-[0_4px_12px_rgba(7,91,250,0.3)] cursor-pointer"
              >
                {bookedSuccess ? "✓ Slot Confirmed!" : "Book Appointment"}
              </button>
            </form>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[10px] text-[#52647E] flex items-center gap-1.5 mt-4">
            <FiCheck className="text-emerald-500 w-3.5 h-3.5" />
            <span>Real-time slot lock prevents double booking</span>
          </div>
        </div>

        {/* 2. Center Card: Main Clinic Dashboard Preview with Rich Clinical Teal & White Colors */}
        <div 
          className="p-5 sm:p-6 rounded-[2rem] text-white border shadow-[0_24px_60px_rgba(4,47,46,0.30)] flex flex-col justify-between"
          style={{ 
            backgroundColor: "#042F2E", 
            background: "linear-gradient(145deg, #042F2E 0%, #064E3B 45%, #083344 100%)",
            borderColor: "rgba(20, 184, 166, 0.4)",
            flex: "1.8 1 420px", 
            minWidth: 0 
          }}
        >
          <div>
            {/* Top Header */}
            <div 
              className="flex items-center justify-between pb-3 border-b mb-3"
              style={{ borderColor: "rgba(20, 184, 166, 0.25)" }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs font-bold font-[family-name:var(--font-outfit)] text-white">Nisschay HMS</span>
                <span className="text-[10px] text-teal-200/80">| Clinic Analytics</span>
              </div>
              <span 
                className="text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold"
                style={{ backgroundColor: "rgba(4, 47, 46, 0.8)", borderColor: "rgba(20, 184, 166, 0.4)", color: "#5EEAD4" }}
              >
                City Clinic
              </span>
            </div>

            {/* 4 KPIs: 2 White, 2 Teal */}
            <div className="grid grid-cols-4 gap-2 mb-4 text-center">
              <div className="p-2 rounded-xl bg-white text-slate-900 border border-teal-100 shadow-sm">
                <div className="text-[9px] text-slate-500 font-semibold">Appointments</div>
                <div className="text-base font-black text-slate-900">24</div>
              </div>
              <div 
                className="p-2 rounded-xl border shadow-sm text-white"
                style={{ backgroundColor: "#0B4D48", borderColor: "rgba(20, 184, 166, 0.4)" }}
              >
                <div className="text-[9px] text-teal-200 font-semibold">OPD Queue</div>
                <div className="text-base font-black text-amber-300">09</div>
              </div>
              <div className="p-2 rounded-xl bg-white text-slate-900 border border-teal-100 shadow-sm">
                <div className="text-[9px] text-slate-500 font-semibold">Consults</div>
                <div className="text-base font-black text-slate-900">17</div>
              </div>
              <div className="p-2 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-sm border border-teal-300/30">
                <div className="text-[9px] text-teal-100 font-semibold">Today Billing</div>
                <div className="text-base font-black text-white">₹28,450</div>
              </div>
            </div>

            {/* Chart + Recent Patients Grid (Matching reference layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Patient Visits (This Week) Bar Chart */}
              <div 
                className="sm:col-span-7 p-3 rounded-xl border"
                style={{ backgroundColor: "#063A36", borderColor: "rgba(20, 184, 166, 0.35)" }}
              >
                <div className="text-[11px] font-bold text-teal-100 mb-2">Patient Visits (This Week)</div>
                {/* SVG Bar Chart */}
                <div className="flex items-end justify-between h-24 pt-2 px-1">
                  {[
                    { day: "Mon", h: "45%" },
                    { day: "Tue", h: "65%" },
                    { day: "Wed", h: "85%" },
                    { day: "Thu", h: "70%" },
                    { day: "Fri", h: "95%" },
                    { day: "Sat", h: "60%" },
                    { day: "Sun", h: "30%" },
                  ].map((bar) => (
                    <div key={bar.day} className="flex flex-col items-center gap-1.5 flex-1">
                      <div className="w-3.5 sm:w-4 rounded-t bg-gradient-to-t from-teal-400 to-teal-200 transition-all hover:brightness-125 shadow-xs" style={{ height: bar.h }} />
                      <span className="text-[9px] font-mono text-teal-200/80 font-medium">{bar.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Patients (Crisp White Container) */}
              <div 
                className="sm:col-span-5 p-3 rounded-xl bg-white text-slate-900 border border-teal-100 shadow-sm"
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-900 mb-2">
                  <span>Recent Patients</span>
                  <span className="text-[9px] text-teal-700 font-semibold cursor-pointer">View All</span>
                </div>
                <div className="space-y-1.5 text-[10px]">
                  <div className="p-1.5 rounded-lg flex items-center justify-between bg-teal-50/70 border border-teal-100">
                    <div>
                      <div className="font-bold text-slate-900">Rahul Deshmukh</div>
                      <div className="text-[9px] text-slate-500">OPD • 10:00 AM</div>
                    </div>
                    <span className="text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-mono font-bold">Paid</span>
                  </div>
                  <div className="p-1.5 rounded-lg flex items-center justify-between bg-slate-50 border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-900">Pooja Patil</div>
                      <div className="text-[9px] text-slate-500">Follow-up • 10:30 AM</div>
                    </div>
                    <span className="text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded font-mono font-bold">Due</span>
                  </div>
                  <div className="p-1.5 rounded-lg flex items-center justify-between bg-teal-50/70 border border-teal-100">
                    <div>
                      <div className="font-bold text-slate-900">Amit Sharma</div>
                      <div className="text-[9px] text-slate-500">Cardiology • 11:15 AM</div>
                    </div>
                    <span className="text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-mono font-bold">Paid</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div 
            className="pt-2.5 border-t text-[10px] text-teal-200 flex items-center justify-between mt-3 font-medium"
            style={{ borderColor: "rgba(20, 184, 166, 0.25)" }}
          >
            <span>Bed Occupancy: 82% (28/34)</span>
            <span className="font-mono text-teal-300/80">ICD-10 Coded • NABH Audit Ready</span>
          </div>
        </div>

        {/* 3. Right Column: Token Status Card + Daily Report Card (as in reference image) */}
        <div 
          className="flex flex-col gap-4"
          style={{ flex: "1 1 280px", minWidth: 0 }}
        >
          
          {/* Token Status Card */}
          <div className="p-5 rounded-[2rem] bg-white border border-slate-200 shadow-[0_8px_28px_rgba(7,20,47,0.05)] text-center flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#52647E]">
              <span className="font-mono uppercase font-bold text-[10px] text-[#075BFA]">Token Status</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>

            <div className="py-2">
              <span className="text-xs text-[#52647E]">Your Token</span>
              <div className="text-4xl sm:text-5xl font-black text-[#075BFA] tracking-tight my-1 font-mono">
                #13
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-bold border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Waiting in Queue
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-100 text-[11px] text-[#52647E] font-medium">
              Estimated time ~ <span className="font-bold text-[#07142F]">15 min</span>
            </div>
          </div>

          {/* Daily Report Card */}
          <div className="p-5 rounded-[2rem] bg-white border border-slate-200 shadow-[0_8px_28px_rgba(7,20,47,0.05)] flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#52647E] mb-2">
              <span className="font-mono uppercase font-bold text-[10px] text-[#075BFA]">Daily Report</span>
              <FiDownload className="text-[#075BFA] w-3.5 h-3.5" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-xl bg-red-50/60 border border-red-200/60 hover:bg-red-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-red-500 text-white font-bold text-[9px] flex items-center justify-center">PDF</span>
                  <span className="font-semibold text-[#07142F] text-[11px]">Daily OPD Report</span>
                </div>
                <FiDownload className="text-red-500 w-3 h-3" />
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/60 border border-emerald-200/60 hover:bg-emerald-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-emerald-600 text-white font-bold text-[9px] flex items-center justify-center">XLS</span>
                  <span className="font-semibold text-[#07142F] text-[11px]">Billing Summary</span>
                </div>
                <FiDownload className="text-emerald-600 w-3 h-3" />
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50/60 border border-blue-200/60 hover:bg-blue-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#075BFA] text-white font-bold text-[9px] flex items-center justify-center">XLS</span>
                  <span className="font-semibold text-[#07142F] text-[11px]">Appointments Log</span>
                </div>
                <FiDownload className="text-[#075BFA] w-3 h-3" />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-[10px] text-[#52647E] text-center font-medium">
              Automated PDF/Excel Export
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

// =========================================================================
// MAIN PAGE COMPONENT
// =========================================================================

export default function HealthcareSystemClient() {
  return (
    <div className="bg-[var(--site-bg)] text-[#07142F] min-h-screen selection:bg-[#075BFA]/10 selection:text-[#075BFA]">
      
      {/* =============================================================
          SECTION 01: PRODUCT HERO (FOLLOWING EXACT REFERENCE LAYOUT)
      ============================================================= */}
      <section id="overview" className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-4xl mx-auto relative z-10 mb-10 sm:mb-14">
          {/* Eyebrow Badge matching reference */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#075BFA]/[0.08] border border-[#075BFA]/25 mb-5 sm:mb-6 shadow-[0_2px_8px_rgba(7,91,250,0.06)]">
            <span className="w-2 h-2 rounded-full bg-[#075BFA] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              HEALTHCARE MANAGEMENT SYSTEM
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#07142F] tracking-tight leading-[1.12] mb-5 sm:mb-6 font-[family-name:var(--font-outfit)]"
          >
            A Connected Healthcare Platform for{" "}
            <span className="text-[#075BFA] relative inline-block whitespace-nowrap">
              Clinics and Hospitals.
              {/* Handcrafted curve accent */}
              <svg
                className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-2.5 sm:h-3 text-[#075BFA] pointer-events-none"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C50 2 150 2 198 9" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-[#52647E] text-base sm:text-lg md:text-[19px] max-w-3xl mx-auto leading-relaxed font-normal mb-8 sm:mb-10">
            Manage appointments, patients, billing, reports and more — with live slot booking, token tracking, AI assistance and WhatsApp communication.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact?service=healthcare-management-system"
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#075BFA] hover:bg-[#0047D6] text-white font-bold text-sm tracking-wide transition-all shadow-[0_6px_22px_rgba(7,91,250,0.38)] hover:shadow-[0_8px_28px_rgba(7,91,250,0.48)] cursor-pointer active:scale-[0.98]"
            >
              <span>Book a Demo</span>
              <FiArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#07142F] hover:text-[#075BFA] font-bold text-sm tracking-wide transition-all border border-slate-200 hover:border-[#075BFA]/40 shadow-[0_2px_10px_rgba(7,20,47,0.05)] cursor-pointer active:scale-[0.98]"
            >
              <span>Explore Features</span>
              <FiArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Hero Product Device Showcase with Live Interactive Mockup & 3D Hospital Badge */}
        <div className="relative max-w-6xl mx-auto mt-6 sm:mt-8">
          {/* Decorative 3D hospital clinic clay graphic badge (matching reference composition) */}
          <div className="absolute -left-3 sm:-left-6 bottom-4 sm:bottom-8 z-30 pointer-events-none hidden md:flex items-center gap-3 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-[0_16px_36px_rgba(7,20,47,0.12)] max-w-xs">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#075BFA] to-blue-400 flex items-center justify-center text-white text-2xl shadow-md shrink-0">
              🏥
            </div>
            <div>
              <div className="text-xs font-bold text-[#07142F] leading-tight">Nisschay Healthcare</div>
              <div className="text-[11px] text-[#52647E]">Multi-Specialty & Clinic Ready</div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-600 font-semibold">Live System</span>
              </div>
            </div>
          </div>

          {/* Device Mockup Frame - High-Precision Clinical Teal Frame */}
          <div 
            className="relative rounded-[1.75rem] sm:rounded-[2.25rem] p-2 sm:p-3 shadow-[0_32px_80px_rgba(4,47,46,0.30)] border overflow-hidden"
            style={{ backgroundColor: "#022423", borderColor: "rgba(20, 184, 166, 0.45)" }}
          >
            {/* Top Device Bar */}
            <div 
              className="flex items-center justify-between px-4 py-2.5 border-b mb-1 rounded-t-xl"
              style={{ backgroundColor: "#021A19", borderColor: "rgba(20, 184, 166, 0.25)" }}
            >
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block shadow-xs" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block shadow-xs" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block shadow-xs" />
              </div>
              <div 
                className="text-[11px] font-mono text-teal-200 flex items-center gap-1.5 px-3.5 py-1 rounded-full border shadow-2xs font-medium"
                style={{ backgroundColor: "#053330", borderColor: "rgba(20, 184, 166, 0.45)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span>nisschay.health/clinic/dashboard</span>
              </div>
              <div className="text-[10px] font-mono font-semibold text-teal-300 hidden sm:block">
                Clinic Admin Console
              </div>
            </div>

            {/* Dashboard Display inside device */}
            <div 
              className="relative min-h-[380px] sm:min-h-[440px] w-full rounded-xl sm:rounded-2xl overflow-hidden"
              style={{ backgroundColor: "#042F2E" }}
            >
              <HeroClinicDashboard />
            </div>
          </div>
        </div>

        {/* 4 Value Pills Bar below device (Exactly matching reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-6xl mx-auto mt-8 sm:mt-12 relative z-10">
          {VALUE_PILLS.map((pill, idx) => {
            const Icon = pill.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 shadow-[0_4px_16px_rgba(7,20,47,0.03)] flex items-start gap-3.5 hover:border-[#075BFA]/30 hover:shadow-[0_8px_24px_rgba(7,91,250,0.08)] transition-all"
              >
                <div className="w-9 h-9 rounded-xl bg-[#075BFA]/[0.08] text-[#075BFA] flex items-center justify-center shrink-0 mt-0.5 border border-[#075BFA]/15">
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#07142F] leading-snug">
                    {pill.title}
                  </h3>
                  <p className="text-[11px] text-[#52647E] mt-1 leading-relaxed">
                    {pill.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =============================================================
          SECTION 02: THE BIGGER PICTURE (THE CHALLENGE & OUR SOLUTION)
      ============================================================= */}
      <section id="challenge" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#075BFA]" />
            <span className="text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              THE BIGGER PICTURE
            </span>
            <span className="w-4 h-[2px] bg-[#075BFA]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#07142F] tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
            Healthcare operations{" "}
            <span className="relative inline-block text-[#075BFA]">
              can be complex.
              <svg
                className="absolute -bottom-1 left-0 w-full h-2 text-[#075BFA] pointer-events-none"
                viewBox="0 0 160 10"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M2 7C40 2 120 2 158 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="text-[#52647E] text-base sm:text-lg mt-4 leading-relaxed">
            Disconnected systems between reception, doctors, and accounts waste precious clinical hours and create patient dissatisfaction.
          </p>
        </div>

        {/* Side-by-Side Comparison with Connected Center Arrow (as in reference image) */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 sm:gap-8 items-center">
          
          {/* Card 1: The Challenge */}
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-[2rem] bg-white border border-[#EADFCF] shadow-[0_12px_36px_rgba(7,20,47,0.05)] relative overflow-hidden">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
                <FiHelpCircle className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 font-bold block">
                  Current Pain Points
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#07142F] tracking-tight">
                  The Challenge
                </h3>
              </div>
            </div>

            <p className="text-[#52647E] text-sm sm:text-base leading-relaxed mb-6">
              Manual scheduling, long waiting queues, scattered patient records and slow communication can impact patient experience and clinic efficiency.
            </p>

            <ul className="space-y-3">
              {CHALLENGES.map((ch, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#07142F]/80">
                  <span className="w-5 h-5 rounded-full bg-red-50 text-red-500 border border-red-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✕
                  </span>
                  <span className="leading-snug">{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Connected Arrow */}
          <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
            <div className="w-12 h-12 rounded-full bg-[#075BFA] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(7,91,250,0.40)]">
              <FiArrowRight className="w-6 h-6 stroke-[2.5]" />
            </div>
          </div>

          {/* Card 2: The Nisschay Solution */}
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-[2rem] bg-gradient-to-b from-[#FFFFFF] to-[#F5F8FF] border-2 border-[#075BFA]/30 shadow-[0_20px_48px_rgba(7,91,250,0.10)] relative overflow-hidden">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-[#075BFA] text-white flex items-center justify-center shrink-0 shadow-md">
                <HiOutlineSparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#075BFA] font-bold block">
                  Engineered Solution
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#07142F] tracking-tight">
                  The Nisschay Solution
                </h3>
              </div>
            </div>

            <p className="text-[#52647E] text-sm sm:text-base leading-relaxed mb-6">
              A modern, all-in-one healthcare management platform with online slot booking, token tracking, AI support, WhatsApp integration and powerful reporting.
            </p>

            <ul className="space-y-3">
              {SOLUTIONS.map((sol, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#07142F]">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                    <FiCheck className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="leading-snug font-medium">{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =============================================================
          SECTION 03: KEY FEATURES (9 CARDS IN 3X3 GRID)
      ============================================================= */}
      <section id="features" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#075BFA]" />
            <span className="text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              KEY FEATURES
            </span>
            <span className="w-4 h-[2px] bg-[#075BFA]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#07142F] tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
            Everything you need to run a modern healthcare setup.
          </h2>
          <p className="text-[#52647E] text-base sm:text-lg mt-4 leading-relaxed">
            Engineered modularly so clinics, diagnostic centers, and multi-specialty hospitals can activate exactly what they need.
          </p>
        </div>

        {/* 3x3 Grid of 9 Cards matching design reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="group p-6 sm:p-7 rounded-[1.75rem] bg-white border border-slate-200 hover:border-[#075BFA]/40 shadow-[0_4px_20px_rgba(7,20,47,0.03)] hover:shadow-[0_16px_36px_rgba(7,91,250,0.10)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#075BFA]/[0.08] group-hover:bg-[#075BFA] text-[#075BFA] group-hover:text-white flex items-center justify-center transition-all duration-300 border border-[#075BFA]/20 group-hover:scale-105">
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-semibold text-[#52647E] uppercase tracking-wider">
                        {feat.tag}
                      </span>
                      {feat.isNew && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold font-mono tracking-wider border border-emerald-300">
                          NEW
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#07142F] group-hover:text-[#075BFA] transition-colors mb-2.5">
                    {feat.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-[#52647E] text-sm leading-relaxed mb-4">
                    {feat.description}
                  </p>
                </div>

                {/* Micro Detail */}
                <div className="pt-3.5 border-t border-slate-100 flex items-center gap-2 text-xs text-[#07142F]/75 font-medium">
                  <FiCheck className="w-3.5 h-3.5 text-[#075BFA] shrink-0" />
                  <span>{feat.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =============================================================
          SECTION 04: HOW IT WORKS (5-STEP WORKFLOW FROM BOOKING TO FOLLOW-UP)
      ============================================================= */}
      <section id="how-it-works" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#075BFA]" />
            <span className="text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              HOW IT WORKS
            </span>
            <span className="w-4 h-[2px] bg-[#075BFA]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#07142F] tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
            A simple and connected workflow from booking to follow-up.
          </h2>
          <p className="text-[#52647E] text-base sm:text-lg mt-4 leading-relaxed">
            Every step is linked in real-time so your patients enjoy zero waiting frustration and your staff avoids manual chaos.
          </p>
        </div>

        {/* 5 Connected Steps Horizontal Scroll / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="relative p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-[0_4px_16px_rgba(7,20,47,0.03)] flex flex-col justify-between hover:border-[#075BFA]/40 transition-all group"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-full bg-[#075BFA]/[0.08] text-[#075BFA] font-mono font-bold text-xs flex items-center justify-center border border-[#075BFA]/20">
                      {step.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-500 group-hover:text-[#075BFA] flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4 stroke-[2.2]" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#075BFA] font-bold block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#07142F] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#52647E] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow indicator for desktop steps */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-[#075BFA]">
                    <FiChevronRight className="w-5 h-5 stroke-[2.5]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =============================================================
          SECTION 05: PRODUCT EXPERIENCE (EXACT 4-CARD STAGE FROM REFERENCE)
      ============================================================= */}
      <section id="experience" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#075BFA]" />
            <span className="text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              PRODUCT EXPERIENCE
            </span>
            <span className="w-4 h-[2px] bg-[#075BFA]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#07142F] tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
            Explore the platform in action.
          </h2>
          <p className="text-[#52647E] text-base sm:text-lg mt-4 leading-relaxed">
            A unified operating system covering online patient booking, real-time waiting tokens, clinic dashboards, and daily automated reports.
          </p>
        </div>

        {/* 4-Card Stage Matching Reference Image */}
        <ProductExperienceStage />
      </section>

      {/* =============================================================
          SECTION 06: BUILT FOR YOUR TEAM (3 ROLES)
      ============================================================= */}
      <section id="team" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[2px] bg-[#075BFA]" />
            <span className="text-xs font-mono font-bold tracking-[0.20em] text-[#075BFA] uppercase">
              BUILT FOR YOUR TEAM
            </span>
            <span className="w-4 h-[2px] bg-[#075BFA]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#07142F] tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
            A complete solution for every role in your clinic.
          </h2>
          <p className="text-[#52647E] text-base sm:text-lg mt-4 leading-relaxed">
            Tailored workspaces and permissions so doctors, receptionists, and administrators work with zero friction.
          </p>
        </div>

        {/* 3 Role Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {TEAM_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.role}
                className="p-7 sm:p-8 rounded-[2rem] bg-white border border-slate-200 hover:border-[#075BFA]/40 shadow-[0_4px_24px_rgba(7,20,47,0.04)] hover:shadow-[0_16px_40px_rgba(7,91,250,0.10)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#075BFA]/[0.08] text-[#075BFA] flex items-center justify-center border border-[#075BFA]/20">
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold border ${role.badgeColor}`}>
                      {role.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[#07142F] tracking-tight mb-4">
                    {role.role}
                  </h3>

                  <ul className="space-y-3 mb-6">
                    {role.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#52647E] leading-relaxed">
                        <FiCheck className="w-4 h-4 text-[#075BFA] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/contact?role=${encodeURIComponent(role.role)}&service=healthcare-management-system`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#075BFA] hover:text-[#0047D6] transition-colors"
                  >
                    <span>Request {role.role} Walkthrough</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =============================================================
          SECTION 07: FINAL CTA (HIGH-CONTRAST SOLID DEEP NAVY QUALITY)
      ============================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div 
          className="relative rounded-[2.25rem] sm:rounded-[2.75rem] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-[0_32px_80px_rgba(7,20,47,0.35)] border border-slate-700/70"
          style={{ 
            backgroundColor: "#07142F", 
            color: "#FFFFFF",
            background: "linear-gradient(135deg, #07142F 0%, #0A1C3B 55%, #07142F 100%)" 
          }}
        >
          {/* Subtle electric blue & teal ambient glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#075BFA]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            
            {/* Left side with Eyebrow, 3D icon & high-contrast copy */}
            <div className="flex-1 max-w-3xl">
              {/* Eyebrow - matching site standard */}
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#075BFA] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#075BFA]" />
                </span>
                <span className="w-5 h-[2px] bg-[#075BFA]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                  HEALTHCARE DIGITIZATION
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.14] font-[family-name:var(--font-outfit)]">
                Ready to digitize your{" "}
                <span className="relative inline-block text-[#075BFA]">
                  clinic or hospital?
                  {/* Underline Arc */}
                  <svg
                    className="absolute -bottom-1 left-0 w-full h-2.5 text-[#075BFA] pointer-events-none"
                    viewBox="0 0 200 10"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M2 7C50 2 150 2 198 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>

              {/* Supporting Paragraph */}
              <p className="text-slate-200 text-sm sm:text-base lg:text-lg mt-3 max-w-2xl leading-relaxed font-normal">
                See how Nisschay&apos;s connected Healthcare Platform can streamline appointments, eliminate waiting lines, and automate daily records.
              </p>

              {/* Three Supporting Points (matching previous CTA standard) */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-6 pt-5 border-t border-slate-700/60">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 text-xs shadow-2xs">
                    <FiDatabase className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">100% Dedicated Database</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-400 text-xs shadow-2xs">
                    <FiActivity className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Live WhatsApp &amp; Queue Sync</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-xs shadow-2xs">
                    <FiCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Deployment in 48 Hours</span>
                </div>
              </div>
            </div>

            {/* Right side CTA Button with High Contrast & Hover Elevation */}
            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              <Link
                href="/contact?service=healthcare-management-system"
                className="group inline-flex items-center gap-3 px-8 sm:px-9 py-4 rounded-full bg-[#075BFA] hover:bg-[#0047D6] text-white font-bold text-sm sm:text-base tracking-wide transition-all shadow-[0_8px_24px_rgba(7,91,250,0.40)] hover:shadow-[0_12px_32px_rgba(7,91,250,0.50)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <span>Book a Demo</span>
                <FiArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
              </Link>
              <span className="text-[11px] text-slate-400 font-medium">
                No credit card required • Personalized walkthrough
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
