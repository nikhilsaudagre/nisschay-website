"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiUsers,
  FiCalendar,
  FiCreditCard,
  FiBookOpen,
  FiBarChart2,
  FiMessageSquare,
  FiShield,
  FiDatabase,
  FiClock,
  FiHelpCircle,
  FiChevronRight,
  FiFileText,
  FiAward,
} from "react-icons/fi";
import { HiOutlineSparkles, HiOutlineAcademicCap } from "react-icons/hi2";

// =========================================================================
// SIMPLE, PLAIN-ENGLISH CONTENT DATA
// =========================================================================

const VALUE_PILLS = [
  {
    icon: HiOutlineAcademicCap,
    title: "Built for schools and colleges",
    subtitle: "Works smoothly for K-12 schools, coaching institutes, and colleges",
  },
  {
    icon: FiCheck,
    title: "One connected campus system",
    subtitle: "Admissions, teachers, accounts, and parents stay on the same page",
  },
  {
    icon: FiClock,
    title: "Saves hours of daily paperwork",
    subtitle: "No more manual attendance registers or handwritten fee receipts",
  },
  {
    icon: FiShield,
    title: "Safe, private campus data",
    subtitle: "Your own dedicated database with role-based access for every staff member",
  },
];

const CHALLENGES = [
  "Paper attendance registers that take too long to check and summarize",
  "Manual fee tracking leading to missed due dates and receipt errors",
  "Parents calling the office repeatedly for timetables, holidays, and marks",
  "Slow exam result preparation and manual report card formatting",
  "Student files scattered across folders, spreadsheets, and desks",
];

const SOLUTIONS = [
  "One-tap digital attendance with instant absent alerts to parents",
  "Online & counter fee collection with automatic GST/tuition receipts",
  "Automated WhatsApp & SMS updates for fees, notices, and exam dates",
  "Instant grade calculation and downloadable term report cards",
  "Clean student profiles with academic, fee, and document history in one click",
];

const FEATURES = [
  {
    id: "student-directory",
    title: "Student Information System",
    isNew: false,
    icon: FiUsers,
    tag: "Core Records",
    description:
      "Keep every student's admission details, guardian contacts, documents, and class history organized in one searchable place.",
    detail: "Find any student record by name, roll number, or phone in seconds.",
  },
  {
    id: "attendance",
    title: "Smart Attendance Tracking",
    isNew: true,
    icon: FiCheck,
    tag: "Daily Operations",
    description:
      "Teachers can mark daily or lecture-wise attendance in under 30 seconds from mobile or desktop, or sync with biometric devices.",
    detail: "Automatically sends instant absence alerts to parents on WhatsApp.",
  },
  {
    id: "fee-management",
    title: "Fee Billing & Online Payments",
    isNew: false,
    icon: FiCreditCard,
    tag: "Accounts",
    description:
      "Manage term fees, installments, scholarships, late fines, and accept UPI, card, bank transfer, or cash with instant receipts.",
    detail: "Clear pending-dues list and daily cashier collection summary.",
  },
  {
    id: "exams-reports",
    title: "Exams & Report Cards",
    isNew: true,
    icon: FiAward,
    tag: "Academics",
    description:
      "Schedule unit tests and term exams, enter subject marks easily, and generate clean, print-ready report cards automatically.",
    detail: "Supports percentage, CGPA, and custom grading rules.",
  },
  {
    id: "parent-alerts",
    title: "Parent WhatsApp & SMS Alerts",
    isNew: true,
    icon: FiMessageSquare,
    tag: "Communication",
    description:
      "Send fee reminders, homework updates, exam schedules, and holiday circulars directly to parents without manual phone calls.",
    detail: "99% message delivery with broadcast logs for the school office.",
  },
  {
    id: "timetable",
    title: "Timetable & Faculty Scheduling",
    isNew: false,
    icon: FiCalendar,
    tag: "Planning",
    description:
      "Create conflict-free class and teacher timetables, assign substitute teachers when someone is on leave, and share schedules online.",
    detail: "Prevents double-booked classrooms or overlapping faculty lectures.",
  },
  {
    id: "admissions",
    title: "Online Admission & Enquiries",
    isNew: false,
    icon: FiFileText,
    tag: "Enrollment",
    description:
      "Capture admission enquiries online, track follow-ups, collect documents digitally, and convert applicants into enrolled students.",
    detail: "Full visibility from first enquiry to confirmed seat.",
  },
  {
    id: "analytics",
    title: "Principal & Management Reports",
    isNew: false,
    icon: FiBarChart2,
    tag: "Insights",
    description:
      "View daily attendance percentages, class-wise academic performance, and monthly fee collection charts in simple dashboards.",
    detail: "Export clean PDF and Excel reports whenever needed.",
  },
  {
    id: "dedicated-db",
    title: "Dedicated Campus Database",
    isNew: false,
    icon: FiDatabase,
    tag: "Security",
    description:
      "Every institution gets its own isolated database and automatic daily backups, keeping student and financial data completely private.",
    detail: "Role-based permissions for Principal, Teachers, and Accounts.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    subtitle: "Admissions",
    title: "Student Enrolls Online",
    description: "Admission forms and documents are saved into a single digital student profile.",
    icon: FiFileText,
  },
  {
    step: "02",
    subtitle: "Morning Routine",
    title: "Quick Digital Attendance",
    description: "Teachers mark attendance in seconds and parents receive instant updates.",
    icon: FiCheck,
  },
  {
    step: "03",
    subtitle: "Fee Desk",
    title: "Easy Fee Payments",
    description: "Parents pay fees online or at the counter and get an instant PDF receipt.",
    icon: FiCreditCard,
  },
  {
    step: "04",
    subtitle: "Academics",
    title: "Marks & Report Cards",
    description: "Faculty enter exam marks and generate formatted report cards in one click.",
    icon: FiBookOpen,
  },
  {
    step: "05",
    subtitle: "Management",
    title: "Clear Daily Reports",
    description: "Principals view attendance, dues, and academic progress in real time.",
    icon: FiBarChart2,
  },
];

const TEAM_ROLES = [
  {
    role: "Principal & Management",
    tag: "Full Oversight",
    badgeColor: "bg-blue-50 text-[#075BFA] border-blue-200",
    icon: HiOutlineAcademicCap,
    responsibilities: [
      "See live attendance across all classes and departments at a glance",
      "Track daily, monthly, and yearly fee collections and pending dues",
      "Review exam performance summaries before parent-teacher meetings",
      "Export clean PDF and Excel reports for trustees and audits",
    ],
  },
  {
    role: "Teachers & Faculty",
    tag: "Classroom Tools",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: FiBookOpen,
    responsibilities: [
      "Mark daily attendance in under 30 seconds from phone or laptop",
      "View assigned class timetables and upcoming exam schedules",
      "Enter internal marks and practical grades with automatic totals",
      "Share notices and homework updates without personal phone numbers",
    ],
  },
  {
    role: "Accounts & Office Staff",
    tag: "Zero Manual Errors",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: FiCreditCard,
    responsibilities: [
      "Collect tuition, bus, and exam fees with instant printable receipts",
      "Send automated fee due reminders to parents via WhatsApp and SMS",
      "Handle new student admissions, ID cards, and transfer certificates",
      "Close daily cash, UPI, and bank reconciliation in minutes",
    ],
  },
];

// =========================================================================
// INTERACTIVE CAMPUS CONSOLE (HERO + EXPERIENCE)
// =========================================================================

function HeroCampusDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "attendance" | "fees">("overview");
  const [notifiedIds, setNotifiedIds] = useState<number[]>([]);

  const handleSendNotice = (roll: number) => {
    if (!notifiedIds.includes(roll)) {
      setNotifiedIds((prev) => [...prev, roll]);
    }
  };

  return (
    <div className="w-full bg-[#081226] text-slate-100 p-4 sm:p-6 flex flex-col justify-between font-sans select-none">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-sm font-bold text-white font-[family-name:var(--font-outfit)]">
            Nisschay Campus ERP
          </span>
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-[#0D1B38] border border-slate-800 text-xs ml-2">
            {(["overview", "attendance", "fees"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-lg font-semibold capitalize transition-colors cursor-pointer ${
                  activeTab === tab
                    ? "bg-[#075BFA] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-300 text-[11px] font-mono">
          Academic Year 2026–27
        </span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
        <div className="p-3.5 rounded-xl bg-[#0D1B38] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Total Students</div>
          <div className="text-2xl font-black text-white mt-1">2,840</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0D1B38] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Today Attendance</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">96.4%</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0D1B38] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Fee Collection</div>
          <div className="text-2xl font-black text-blue-400 mt-1">₹42.8L</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#0D1B38] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Active Faculty</div>
          <div className="text-2xl font-black text-white mt-1">142</div>
        </div>
      </div>

      {/* Main Table / Action View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#0B1730] border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
            <span>CLASS 10-A • STUDENT DIRECTORY</span>
            <span className="text-blue-400">
              {activeTab === "attendance" ? "Morning Roll Call" : activeTab === "fees" ? "Fee Ledger" : "Term 2"}
            </span>
          </div>

          {[
            { roll: 14, name: "Aarav Patel", att: "98.2%", fee: "Paid", due: false },
            { roll: 15, name: "Diya Sengupta", att: "96.0%", fee: "Paid", due: false },
            { roll: 16, name: "Rohan Nair", att: "91.5%", fee: "Term 2 Due", due: true },
          ].map((student) => {
            const sent = notifiedIds.includes(student.roll);
            return (
              <div
                key={student.roll}
                className="p-3 rounded-xl bg-[#0F2042] border border-slate-700/50 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-white">
                    #{student.roll} {student.name}
                  </div>
                  <div className="text-xs text-slate-400">Attendance: {student.att}</div>
                </div>
                {student.due ? (
                  <button
                    type="button"
                    onClick={() => handleSendNotice(student.roll)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      sent
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    {sent ? "Reminder Sent ✓" : "Send Fee Reminder"}
                  </button>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                    {student.fee} ✓
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 p-4 rounded-xl bg-[#0B1730] border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-blue-400 uppercase mb-3">
              Exam &amp; Report Cards
            </div>
            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-[#0F2042] border border-slate-700/40 flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-white">Mathematics Term 2</div>
                  <div className="text-[11px] text-slate-400">Room 302 • 10:00 AM</div>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                  Scheduled
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#0F2042] border border-slate-700/40 flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-white">Physics Practical</div>
                  <div className="text-[11px] text-slate-400">Science Lab 2 • 02:00 PM</div>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  Completed
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Parent SMS &amp; WhatsApp Sync</span>
            <span className="text-emerald-400 font-semibold">99.1% Delivered</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN PAGE CLIENT COMPONENT
// =========================================================================

export default function EducationSystemClient() {
  return (
    <div className="bg-white text-[#07142F] min-h-screen selection:bg-[#075BFA]/10 selection:text-[#075BFA]">
      {/* SECTION 01: PRODUCT HERO */}
      <section id="overview" className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-4xl mx-auto relative z-10 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
              SCHOOL &amp; COLLEGE MANAGEMENT SYSTEM
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-[#0047E8] tracking-tight leading-[1.08] mb-5 sm:mb-6 font-[family-name:var(--font-outfit)]">
            A Smart Campus Platform for Schools and Colleges.
          </h1>

          <p className="text-[#52647E] text-base sm:text-lg md:text-[19px] max-w-3xl mx-auto leading-relaxed font-normal mb-8 sm:mb-10">
            Organize student records, daily attendance, online fee collection, exam report cards, and parent communication — all in one simple system.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact?service=school-college-management-system"
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#075BFA] hover:bg-[#0047E8] text-white font-bold text-sm tracking-wide transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>Book a Demo</span>
              <FiArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <a
              href="#features"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#07142F] hover:text-[#075BFA] font-bold text-sm tracking-wide transition-colors border border-slate-300 hover:border-[#075BFA]/40 cursor-pointer active:scale-[0.98]"
            >
              <span>Explore Features</span>
              <FiArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Hero Interactive Console inside Cool Ice-Blue Glass Bezel */}
        <div className="relative max-w-6xl mx-auto mt-6 sm:mt-8">
          <div className="rounded-[28px] sm:rounded-[34px] p-2.5 sm:p-3 bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] border border-[#075BFA]/20 shadow-[0_18px_46px_rgba(7,20,47,0.08)]">
            <div className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-slate-800 bg-[#081226]">
              <HeroCampusDashboard />
            </div>
          </div>
        </div>

        {/* 4 Value Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-6xl mx-auto mt-8 sm:mt-10 relative z-10">
          {VALUE_PILLS.map((pill, idx) => {
            const Icon = pill.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-[20px] bg-white border border-slate-200 flex items-start gap-3.5 hover:border-[#075BFA]/40 transition-colors"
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

      {/* SECTION 02: THE BIGGER PICTURE */}
      <section id="challenge" className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 max-w-6xl mx-auto relative z-10 border-t border-slate-200/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
              <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                THE BIGGER PICTURE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0047E8] tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
              Campus administration takes too much manual work.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Disconnected registers, fee sheets, and parent phone calls slow down teachers and office staff every single day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5 p-7 sm:p-9 rounded-[26px] bg-white border border-slate-200">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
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
              Manual attendance, spreadsheet fee tracking, and slow parent updates create extra paperwork and confusion.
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

          <div className="lg:col-span-1 flex items-center justify-center py-2 lg:py-0">
            <div className="w-12 h-12 rounded-full bg-[#075BFA] text-white flex items-center justify-center">
              <FiArrowRight className="w-6 h-6 stroke-[2.5]" />
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-9 rounded-[26px] bg-gradient-to-b from-[#FFFFFF] to-[#F4F8FF] border border-[#075BFA]/30">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-[#075BFA] text-white flex items-center justify-center shrink-0">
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
              An all-in-one campus platform with digital attendance, online fee receipts, report cards, and automatic parent alerts.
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

      {/* SECTION 03: KEY FEATURES */}
      <section id="features" className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
              <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                KEY FEATURES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0047E8] tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
              Everything you need to run a modern school or college.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Built in modular sections so schools, junior colleges, and degree campuses can use exactly the tools they need.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="group p-6 sm:p-7 rounded-[26px] bg-white border border-slate-200 hover:border-[#075BFA]/40 transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#075BFA]/[0.08] group-hover:bg-[#075BFA] text-[#075BFA] group-hover:text-white flex items-center justify-center transition-colors duration-200 border border-[#075BFA]/20">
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

                  <h3 className="text-lg sm:text-xl font-bold text-[#07142F] group-hover:text-[#075BFA] transition-colors mb-2.5">
                    {feat.title}
                  </h3>

                  <p className="text-[#52647E] text-sm leading-relaxed mb-4">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 flex items-center gap-2 text-xs text-[#07142F]/75 font-medium">
                  <FiCheck className="w-3.5 h-3.5 text-[#075BFA] shrink-0" />
                  <span>{feat.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 04: HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
              <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                HOW IT WORKS
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0047E8] tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
              A simple workflow from admission to annual results.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Every department stays connected so parents get timely updates and staff avoid duplicate data entry.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="relative p-5 sm:p-6 rounded-[22px] bg-white border border-slate-200 flex flex-col justify-between hover:border-[#075BFA]/40 transition-colors group"
              >
                <div>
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

      {/* SECTION 05: BUILT FOR YOUR TEAM */}
      <section id="team" className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 max-w-7xl mx-auto relative z-10 border-t border-slate-200/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
              <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                BUILT FOR YOUR TEAM
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0047E8] tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
              Easy tools for every role on campus.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Dedicated logins and clear screens for principals, faculty members, and office staff.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {TEAM_ROLES.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.role}
                className="p-7 sm:p-8 rounded-[26px] bg-white border border-slate-200 hover:border-[#075BFA]/40 transition-colors flex flex-col justify-between"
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
                    href={`/contact?role=${encodeURIComponent(role.role)}&service=school-college-management-system`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#075BFA] hover:text-[#0047E8] transition-colors"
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

      {/* SECTION 06: FINAL CTA */}
      <section className="relative z-10 w-full py-10 sm:py-14 lg:py-16 bg-white select-none">
        <div className="w-full bg-[#075BFA] text-white py-16 sm:py-20 lg:py-24 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            <div className="flex-1 max-w-3xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.2)]" aria-hidden="true" />
                <span className="h-px w-8 bg-white/45" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-white/95 uppercase">
                  CAMPUS DIGITIZATION
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
                Ready to simplify your school or college operations?
              </h2>

              <p className="border-l-2 border-white/45 pl-4 sm:pl-5 text-white/90 text-sm sm:text-base lg:text-lg mt-4 max-w-2xl leading-relaxed font-normal">
                See how Nisschay&apos;s Campus Platform can organize attendance, fee collection, exams, and parent communication in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-6 pt-5 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiDatabase className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">Dedicated Campus Database</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiMessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">Parent WhatsApp Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">Fast Staff Onboarding</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              <Link
                href="/contact?service=school-college-management-system"
                className="group inline-flex items-center gap-3 px-8 sm:px-9 py-4 rounded-full bg-white hover:bg-slate-50 text-[#075BFA] font-bold text-sm sm:text-base tracking-wide transition-colors active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <span>Book a Demo</span>
                <FiArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform stroke-[2.5]" />
              </Link>
              <span className="text-[11px] text-white/80 font-medium">
                No credit card required • Personalized walkthrough
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
