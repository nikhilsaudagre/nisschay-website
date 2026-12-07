"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiMessageSquare,
  FiCpu,
  FiFileText,
  FiCalendar,
  FiUsers,
  FiBarChart2,
  FiShield,
  FiDatabase,
  FiClock,
  FiHelpCircle,
  FiChevronRight,
  FiZap,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

// =========================================================================
// SIMPLE, PLAIN-ENGLISH CONTENT DATA
// =========================================================================

const VALUE_PILLS = [
  {
    icon: FiZap,
    title: "Instant replies 24/7",
    subtitle: "Never miss a customer enquiry even after office hours or on weekends",
  },
  {
    icon: FiUsers,
    title: "Every lead saved automatically",
    subtitle: "WhatsApp, website, and form enquiries flow straight into one clean CRM",
  },
  {
    icon: FiFileText,
    title: "Quotes and bookings in seconds",
    subtitle: "AI checks your calendar, sends a PDF quote, and confirms the slot",
  },
  {
    icon: FiShield,
    title: "Private & under your control",
    subtitle: "Your customer data stays in your own database with full team handover",
  },
];

const CHALLENGES = [
  "Slow replies on WhatsApp causing interested leads to go to competitors",
  "Customer details lost inside personal chats and messy spreadsheets",
  "Hours spent answering the same pricing and availability questions",
  "Delayed quotes and forgotten follow-ups losing confirmed bookings",
  "No clear view of how many enquiries turned into paying clients",
];

const SOLUTIONS = [
  "AI assistant replies in under 2 seconds with accurate service and pricing details",
  "Every conversation automatically creates a clean client profile in your CRM",
  "AI checks live calendar availability and books calls or appointments automatically",
  "One-click or automatic branded PDF quotes sent straight inside WhatsApp",
  "Automated follow-up reminders and clear daily conversion dashboards",
];

const FEATURES = [
  {
    id: "ai-replies",
    title: "24/7 AI WhatsApp & Web Assistant",
    isNew: true,
    icon: FiCpu,
    tag: "AI Assistant",
    description:
      "Answers customer questions naturally in simple language using your real pricing, services, and availability rules.",
    detail: "Replies in under 2 seconds, day or night.",
  },
  {
    id: "lead-crm",
    title: "Automatic Lead Capture CRM",
    isNew: false,
    icon: FiUsers,
    tag: "Client Pipeline",
    description:
      "Saves every enquiry with name, phone, requirement, status, and full chat history in one organized dashboard.",
    detail: "Track New, Quoted, Follow-up, and Confirmed clients easily.",
  },
  {
    id: "auto-quotes",
    title: "Instant PDF Quote Builder",
    isNew: true,
    icon: FiFileText,
    tag: "Proposals",
    description:
      "Generates itemized, branded PDF estimates based on client requirements and delivers them directly on WhatsApp or email.",
    detail: "Clients can accept and confirm their booking in one tap.",
  },
  {
    id: "calendar-sync",
    title: "Smart Calendar & Slot Booking",
    isNew: false,
    icon: FiCalendar,
    tag: "Scheduling",
    description:
      "Checks your team's open dates in real time and locks in consultation calls or project dates without back-and-forth messages.",
    detail: "Prevents double-bookings and missed appointments.",
  },
  {
    id: "follow-ups",
    title: "Automated Follow-Up Sequences",
    isNew: true,
    icon: FiClock,
    tag: "Retention",
    description:
      "Automatically sends polite reminders if a client has not replied to a quote or needs a scheduled check-in.",
    detail: "Increases quote-to-booking conversion without manual chasing.",
  },
  {
    id: "human-handover",
    title: "Instant Team Handover",
    isNew: false,
    icon: FiMessageSquare,
    tag: "Team Inbox",
    description:
      "Your sales or support staff can step into any live chat at any moment, pause AI, and continue the conversation personally.",
    detail: "Full context and summary ready before you type a word.",
  },
  {
    id: "whatsapp-api",
    title: "Official WhatsApp Business Sync",
    isNew: false,
    icon: FiZap,
    tag: "Messaging",
    description:
      "Built on the official Meta WhatsApp Cloud API so your business number stays verified, reliable, and policy-compliant.",
    detail: "Supports text, PDF documents, and interactive buttons.",
  },
  {
    id: "analytics",
    title: "Conversion & Response Analytics",
    isNew: false,
    icon: FiBarChart2,
    tag: "Reporting",
    description:
      "See total leads received, average response time, quotes sent, and confirmed revenue in one clear daily report.",
    detail: "Export clean summaries anytime for team reviews.",
  },
  {
    id: "dedicated-db",
    title: "Dedicated Private Database",
    isNew: false,
    icon: FiDatabase,
    tag: "Security",
    description:
      "All client records, quotes, and chat logs are stored in your own isolated database with daily backups and role permissions.",
    detail: "You own 100% of your customer data and workflows.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    subtitle: "Enquiry",
    title: "Client Sends a Message",
    description: "A customer messages on WhatsApp or submits your website contact form.",
    icon: FiMessageSquare,
  },
  {
    step: "02",
    subtitle: "AI Response",
    title: "Instant Helpful Reply",
    description: "AI understands the request, checks availability, and answers right away.",
    icon: FiCpu,
  },
  {
    step: "03",
    subtitle: "Quote & Slot",
    title: "PDF Quote & Booking",
    description: "An itemized quote PDF is shared and the preferred date or call is reserved.",
    icon: FiFileText,
  },
  {
    step: "04",
    subtitle: "CRM Sync",
    title: "Lead Saved & Organized",
    description: "Client details, quote value, and status update automatically in your CRM.",
    icon: FiUsers,
  },
  {
    step: "05",
    subtitle: "Follow-Up",
    title: "Automated Reminders",
    description: "Polite follow-ups and booking confirmations keep every deal moving forward.",
    icon: FiCheck,
  },
];

const TEAM_ROLES = [
  {
    role: "Business Owners",
    tag: "Clear Growth",
    badgeColor: "bg-blue-50 text-[#075BFA] border-blue-200",
    icon: FiBarChart2,
    responsibilities: [
      "See every daily enquiry, quote sent, and confirmed booking in one view",
      "Stop losing leads from delayed replies or missed WhatsApp messages",
      "Know which services bring the highest conversion without asking for spreadsheets",
      "Scale enquiry handling without hiring extra front-desk staff",
    ],
  },
  {
    role: "Sales & Client Team",
    tag: "Faster Closings",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: FiMessageSquare,
    responsibilities: [
      "Let AI collect basic details, budget, and preferred dates automatically",
      "Take over warm, qualified leads with a complete summary already prepared",
      "Send clean branded PDF quotes in seconds instead of typing manually",
      "Never forget a follow-up with automatic daily task reminders",
    ],
  },
  {
    role: "Operations & Support",
    tag: "Organized Work",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: FiCalendar,
    responsibilities: [
      "Keep confirmed dates, client requirements, and documents synced in one place",
      "Send automatic confirmation messages and pre-meeting checklists",
      "Answer common client support questions automatically 24/7",
      "Keep full conversation history searchable for the entire team",
    ],
  },
];

// =========================================================================
// INTERACTIVE AI & CRM CONSOLE
// =========================================================================

function HeroAIWorkspaceDashboard() {
  const [selectedLead, setSelectedLead] = useState(0);
  const [quoteSent, setQuoteSent] = useState(true);

  const leads = [
    {
      name: "Karan Malhotra",
      topic: "Dec 14 Commercial Shoot • Quote ₹85,000",
      status: "Quote Sent",
      reply: "Checking Dec 14th calendar & sending QT-2026-0418_v1.pdf...",
      userMsg: "Hi! I need pricing for a commercial shoot on Dec 14th. Do you have slots open?",
    },
    {
      name: "Meera Joshi",
      topic: "Website + CRM Setup • Call Booked",
      status: "Booked",
      reply: "Your discovery call is confirmed for Tomorrow at 11:00 AM.",
      userMsg: "Can we book a quick call tomorrow morning to discuss a new website?",
    },
    {
      name: "Siddharth Verma",
      topic: "WhatsApp Automation • Proposal Ready",
      status: "Qualified",
      reply: "We have saved your requirements and prepared your custom estimate.",
      userMsg: "Looking for WhatsApp auto-replies and CRM sync for my clinic.",
    },
  ];

  const active = leads[selectedLead];

  return (
    <div className="w-full bg-[#0A131A] text-slate-100 p-4 sm:p-6 flex flex-col justify-between font-sans select-none">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="text-sm font-bold text-white font-[family-name:var(--font-outfit)]">
            Nisschay AI &amp; CRM Workspace
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-700/60 text-emerald-300 text-[11px] font-mono">
          WhatsApp Cloud API v21.0 • Active
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
        <div className="p-3.5 rounded-xl bg-[#101E28] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Auto Quotes Sent</div>
          <div className="text-2xl font-black text-white mt-1">1,240</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#101E28] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Response Time</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">&lt; 1.8s</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#101E28] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Confirmed Bookings</div>
          <div className="text-2xl font-black text-blue-400 mt-1">318</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#101E28] border border-slate-800">
          <div className="text-[11px] text-slate-400 font-mono uppercase">Automation Rate</div>
          <div className="text-2xl font-black text-white mt-1">94.2%</div>
        </div>
      </div>

      {/* Interactive Split: Lead List + Live AI Thread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#0F1B24] border border-slate-800 space-y-2.5">
          <div className="text-xs font-mono text-slate-400 uppercase mb-1">
            Recent Enquiries (Click to inspect)
          </div>
          {leads.map((lead, idx) => (
            <button
              key={lead.name}
              type="button"
              onClick={() => setSelectedLead(idx)}
              className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                selectedLead === idx
                  ? "bg-[#142938] border-[#075BFA]/60"
                  : "bg-[#0C161E] border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-white">{lead.name}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                  {lead.status}
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-1">{lead.topic}</div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 p-4 rounded-xl bg-[#0F1B24] border border-slate-800 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span>LIVE WHATSAPP + AI WORKFLOW</span>
              <span className="text-emerald-400">Synced with CRM</span>
            </div>

            <div className="p-3 rounded-xl bg-[#162632] border border-slate-700/50 text-xs sm:text-sm text-slate-200 max-w-lg">
              <div className="text-[10px] text-slate-400 font-mono mb-1">{active.name}</div>
              {active.userMsg}
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-700/40 text-xs sm:text-sm text-emerald-100 ml-auto max-w-lg">
              <div className="text-[10px] text-emerald-300 font-mono mb-1">Nisschay AI Assistant</div>
              {active.reply}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              Meta Graph API v21.0 • Webhook Uptime 99.98%
            </span>
            <button
              type="button"
              onClick={() => setQuoteSent(!quoteSent)}
              className="px-3.5 py-1.5 rounded-lg bg-[#075BFA] hover:bg-[#0047E8] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {quoteSent ? "Quote Synced to CRM ✓" : "Send Follow-Up Quote"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// MAIN PAGE CLIENT COMPONENT
// =========================================================================

export default function AIAutomationClient() {
  return (
    <div className="bg-white text-[#07142F] min-h-screen selection:bg-[#075BFA]/10 selection:text-[#075BFA]">
      {/* SECTION 01: PRODUCT HERO */}
      <section id="overview" className="relative pt-28 sm:pt-36 lg:pt-40 pb-16 lg:pb-24 px-5 sm:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center max-w-4xl mx-auto relative z-10 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" aria-hidden="true" />
            <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#075BFA] uppercase">
              AI &amp; AUTOMATION SYSTEM
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-[#0047E8] tracking-tight leading-[1.08] mb-5 sm:mb-6 font-[family-name:var(--font-outfit)]">
            Turn Customer Conversations Into Organized Workflows.
          </h1>

          <p className="text-[#52647E] text-base sm:text-lg md:text-[19px] max-w-3xl mx-auto leading-relaxed font-normal mb-8 sm:mb-10">
            Capture leads automatically, reply to enquiries on WhatsApp 24/7 with AI, send instant PDF quotes, and keep every follow-up organized in one CRM.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact?service=ai-client-management-automation"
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
            <div className="rounded-[20px] sm:rounded-[24px] overflow-hidden border border-slate-800 bg-[#0A131A]">
              <HeroAIWorkspaceDashboard />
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
              Manual lead handling costs you real customers.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Replying late on WhatsApp, copying enquiries into sheets, and sending manual quotes waste hours every day.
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
              Slow responses, scattered messages, and missed follow-ups make it harder to convert enquiries into paying clients.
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
              A connected AI assistant and CRM that replies in seconds, saves every lead, sends PDF quotes, and automates follow-ups.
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
              Practical AI and CRM tools built for daily business work.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Every feature is designed to save staff hours while giving your customers fast, polite, and accurate responses.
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
              From first message to confirmed client in minutes.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Every message, quote, and follow-up works together automatically so your team focuses on delivering great service.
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
              Designed for owners, sales teams, and operations.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="border-l-2 border-[#075BFA] pl-4 sm:pl-5 text-[#52647E] text-sm sm:text-base lg:text-[17px] leading-relaxed">
              Clear roles and instant human takeover whenever a customer needs personal attention.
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
                    href={`/contact?role=${encodeURIComponent(role.role)}&service=ai-client-management-automation`}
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
                  AI &amp; WORKFLOW AUTOMATION
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.08] font-[family-name:var(--font-outfit)]">
                Ready to automate your enquiries and client follow-ups?
              </h2>

              <p className="border-l-2 border-white/45 pl-4 sm:pl-5 text-white/90 text-sm sm:text-base lg:text-lg mt-4 max-w-2xl leading-relaxed font-normal">
                See how Nisschay&apos;s AI Client Management platform can reply to leads in seconds, send PDF quotes, and keep your sales pipeline organized.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-6 mt-6 pt-5 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiCpu className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">24/7 AI Assistant</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiMessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">Official WhatsApp API</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center text-white text-xs">
                    <FiCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-white">Custom Fit for Your Business</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              <Link
                href="/contact?service=ai-client-management-automation"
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
