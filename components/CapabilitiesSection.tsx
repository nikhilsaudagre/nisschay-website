import Link from "next/link";

export default function CapabilitiesSection() {
    return (
        <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 xl:px-10 bg-[var(--site-bg)]">
            <style dangerouslySetInnerHTML={{ __html: `
                @media (min-width: 768px) {
                    #capabilities-columns {
                        display: grid !important;
                        grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
                    }
                }
                @media (max-width: 767px) {
                    #capabilities-columns {
                        display: grid !important;
                        grid-template-columns: 1fr !important;
                    }
                }

                /* Interactive Hover Micro-Interactions */
                #capabilities-columns .cap-card {
                    transition: background-color 0.3s ease, border-color 0.3s ease;
                }
                #capabilities-columns .cap-card:hover {
                    background-color: rgba(255, 255, 255, 0.85);
                }

                #capabilities-columns .cap-icon-box {
                    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                                background-color 0.3s ease,
                                border-color 0.3s ease,
                                box-shadow 0.35s ease;
                }
                #capabilities-columns .cap-card:hover .cap-icon-box {
                    transform: translateY(-8px);
                    background-color: #075BFA !important;
                    border-color: #075BFA !important;
                    box-shadow: 0 12px 28px -4px rgba(7, 91, 250, 0.40) !important;
                }

                #capabilities-columns .cap-card:hover .cap-svg path[fill]:not([fill="none"]),
                #capabilities-columns .cap-card:hover .cap-svg rect[fill]:not([fill="none"]),
                #capabilities-columns .cap-card:hover .cap-svg ellipse[fill]:not([fill="none"]) {
                    fill: #FFFFFF !important;
                }
                #capabilities-columns .cap-card:hover .cap-svg path[stroke]:not([stroke="none"]) {
                    stroke: rgba(255, 255, 255, 0.85) !important;
                }
                #capabilities-columns .cap-card:hover .cap-svg text {
                    fill: #075BFA !important;
                }
                #capabilities-columns .cap-card:hover .cap-arrow {
                    color: #075BFA !important;
                    transform: translate(3px, -3px);
                }
                #capabilities-columns .cap-card:hover .cap-title {
                    color: #075BFA !important;
                }
            `}} />

            <div className="max-w-6xl xl:max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-10 sm:mb-14">
                    {/* Eyebrow badge matching brand */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2FE] border border-[#BFDBFE]/80 shadow-xs mb-3.5">
                        <svg className="w-3.5 h-3.5 text-[#075BFA]" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 2L2 7L12 12L22 7L12 2Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M2 12L12 17L22 12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M2 17L12 22L22 17"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="text-xs font-semibold text-[#075BFA] tracking-wide">
                            OUR CAPABILITIES
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[46px] lg:text-[48px] text-[#07142F] tracking-tight">
                        What We&apos;re <span className="text-[#075BFA]">Good At</span>
                    </h2>

                    {/* Supporting text */}
                    <p className="mt-2.5 text-slate-600 font-sans text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        The key strengths we use to build practical, reliable and scalable digital solutions.
                    </p>
                </div>

                {/* Main Directory Container (Warm-White Card matching Selected Projects) */}
                <div className="relative rounded-[2rem] sm:rounded-[2.25rem] bg-gradient-to-b from-[#FFFFFF] via-[#FAF9F5] to-[#F7F5EE] border border-[#E2D9CC] shadow-[0_20px_50px_-10px_rgba(7,20,47,0.06),0_4px_16px_rgba(7,20,47,0.02)] overflow-hidden">
                    {/* Top Featured Block: Nisschay Engineering */}
                    <div className="p-7 sm:p-9 xl:p-10 flex items-start justify-between gap-5 border-b border-[#E2D9CC]/90 group hover:bg-white/50 transition-colors">
                        <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                            {/* App squircle icon with interactive lift */}
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-3 shrink-0 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#075BFA]/50 group-hover:shadow-[0_10px_24px_rgba(7,91,250,0.2)]">
                                <svg className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" viewBox="0 0 48 48" fill="none">
                                    <defs>
                                        <linearGradient id="engGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#3B82F6" />
                                            <stop offset="100%" stopColor="#1D4ED8" />
                                        </linearGradient>
                                        <linearGradient id="engGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#60A5FA" />
                                            <stop offset="100%" stopColor="#2563EB" />
                                        </linearGradient>
                                        <linearGradient id="engGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#93C5FD" />
                                            <stop offset="100%" stopColor="#3B82F6" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M24 38L8 29.5L24 21L40 29.5L24 38Z" fill="url(#engGrad1)" />
                                    <path d="M24 29L8 20.5L24 12L40 20.5L24 29Z" fill="url(#engGrad2)" />
                                    <path d="M24 20L8 11.5L24 3L40 11.5L24 20Z" fill="url(#engGrad3)" />
                                    <path d="M24 4.5L12 11.5L24 18.5L36 11.5L24 4.5Z" fill="white" fillOpacity="0.32" />
                                </svg>
                            </div>

                            <div>
                                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#07142F] tracking-tight">
                                    Nisschay Engineering
                                </h3>
                                <p className="text-slate-500 font-sans text-xs sm:text-[14.5px] mt-1 sm:mt-1.5 leading-relaxed max-w-3xl">
                                    A complete engineering capability to turn business needs into practical, secure and scalable digital products.
                                </p>
                            </div>
                        </div>

                        {/* Top-right subtle arrow */}
                        <div className="text-slate-400 group-hover:text-[#075BFA] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all pt-1 shrink-0">
                            <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                        </div>
                    </div>

                    {/* 5 Equal Columns strictly in ONE Single Row on md+ */}
                    <div
                        id="capabilities-columns"
                        className="divide-y md:divide-y-0 md:divide-x divide-[#E2D9CC]/90"
                    >
                        {/* 01. Business Workflows */}
                        <div className="cap-card p-6 lg:p-7 xl:p-8 flex flex-col justify-between cursor-pointer">
                            <div>
                                <div className="flex items-start justify-between">
                                    {/* Icon Box: Lifts and turns blue on hover */}
                                    <div className="cap-icon-box w-12 h-12 rounded-xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-2.5">
                                        <svg className="cap-svg w-7 h-7" viewBox="0 0 36 36" fill="none">
                                            <rect x="13" y="4" width="10" height="8" rx="2" fill="#2563EB" />
                                            <path d="M18 12V18M9 18H27M9 18V22M27 18V22" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
                                            <rect x="4" y="22" width="10" height="8" rx="2" fill="#F59E0B" />
                                            <rect x="22" y="22" width="10" height="8" rx="2" fill="#0284C7" />
                                        </svg>
                                    </div>
                                    <span className="cap-arrow text-slate-300 text-sm transition-transform duration-300">
                                        ↗
                                    </span>
                                </div>
                                <h4 className="cap-title font-display font-bold text-base text-[#07142F] mt-5 mb-2 tracking-tight transition-colors duration-300">
                                    Business Workflows
                                </h4>
                                <p className="text-slate-500 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                                    Turn business processes into simple digital workflows.
                                </p>
                            </div>
                        </div>

                        {/* 02. System Integration */}
                        <div className="cap-card p-6 lg:p-7 xl:p-8 flex flex-col justify-between cursor-pointer">
                            <div>
                                <div className="flex items-start justify-between">
                                    {/* Icon Box: Lifts and turns blue on hover */}
                                    <div className="cap-icon-box w-12 h-12 rounded-xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-2.5">
                                        <svg className="cap-svg w-7 h-7" viewBox="0 0 36 36" fill="none">
                                            <path
                                                d="M7 10C7 8.5 8.5 7 10 7H15C15 8.5 16.5 10 18 10C19.5 10 21 8.5 21 7H21C22.5 7 24 8.5 24 10V15C22.5 15 21 16.5 21 18C21 19.5 22.5 21 24 21V26C24 27.5 22.5 29 21 29H15C15 27.5 13.5 26 12 26C10.5 26 9 27.5 9 29H9C7.5 29 7 27.5 7 26V10Z"
                                                fill="#3B82F6"
                                            />
                                            <path
                                                d="M20 12C20 11 21 10 22 10H27C28 10 29 11 29 12V17C28 17 27 18 27 19C27 20 28 21 29 21V23C29 24 28 25 27 25H23C23 24 22 23 21 23V12Z"
                                                fill="#93C5FD"
                                            />
                                        </svg>
                                    </div>
                                    <span className="cap-arrow text-slate-300 text-sm transition-transform duration-300">
                                        ↗
                                    </span>
                                </div>
                                <h4 className="cap-title font-display font-bold text-base text-[#07142F] mt-5 mb-2 tracking-tight transition-colors duration-300">
                                    System Integration
                                </h4>
                                <p className="text-slate-500 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                                    Connect software with other tools, APIs and platforms.
                                </p>
                            </div>
                        </div>

                        {/* 03. Backend & Data */}
                        <div className="cap-card p-6 lg:p-7 xl:p-8 flex flex-col justify-between cursor-pointer">
                            <div>
                                <div className="flex items-start justify-between">
                                    {/* Icon Box: Lifts and turns blue on hover */}
                                    <div className="cap-icon-box w-12 h-12 rounded-xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-2.5">
                                        <svg className="cap-svg w-7 h-7" viewBox="0 0 36 36" fill="none">
                                            <ellipse cx="14" cy="9" rx="9" ry="3.5" fill="#93C5FD" />
                                            <path d="M5 9V16C5 18 9 19.5 14 19.5C19 19.5 23 18 23 16V9" fill="#2563EB" />
                                            <ellipse cx="14" cy="16" rx="9" ry="3.5" fill="#60A5FA" fillOpacity="0.4" />
                                            <path d="M5 16V23C5 25 9 26.5 14 26.5C19 26.5 23 25 23 23V16" fill="#1D4ED8" />
                                            <path
                                                d="M22 17L28 14.5V21C28 24.5 25.5 27 22 28C18.5 27 16 24.5 16 21V14.5L22 17Z"
                                                fill="#60A5FA"
                                                stroke="white"
                                                strokeWidth="1.2"
                                            />
                                            <path d="M20 21L21.5 22.5L24.5 19.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="cap-arrow text-slate-300 text-sm transition-transform duration-300">
                                        ↗
                                    </span>
                                </div>
                                <h4 className="cap-title font-display font-bold text-base text-[#07142F] mt-5 mb-2 tracking-tight transition-colors duration-300">
                                    Backend &amp; Data
                                </h4>
                                <p className="text-slate-500 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                                    Build secure, reliable and well-organized data systems.
                                </p>
                            </div>
                        </div>

                        {/* 04. AI Functionality */}
                        <div className="cap-card p-6 lg:p-7 xl:p-8 flex flex-col justify-between cursor-pointer">
                            <div>
                                <div className="flex items-start justify-between">
                                    {/* Icon Box: Lifts and turns blue on hover */}
                                    <div className="cap-icon-box w-12 h-12 rounded-xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-2.5">
                                        <svg className="cap-svg w-7 h-7" viewBox="0 0 36 36" fill="none">
                                            <path d="M12 4V7M18 4V7M24 4V7M12 29V32M18 29V32M24 29V32M4 12H7M4 18H7M4 24H7M29 12H32M29 18H32M29 24H32" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
                                            <rect x="7" y="7" width="22" height="22" rx="5" fill="#2563EB" />
                                            <rect x="9.5" y="9.5" width="17" height="17" rx="3.5" fill="#1D4ED8" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" />
                                            <text x="18" y="21" textAnchor="middle" fill="white" fontSize="9" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
                                                AI
                                            </text>
                                        </svg>
                                    </div>
                                    <span className="cap-arrow text-slate-300 text-sm transition-transform duration-300">
                                        ↗
                                    </span>
                                </div>
                                <h4 className="cap-title font-display font-bold text-base text-[#07142F] mt-5 mb-2 tracking-tight transition-colors duration-300">
                                    AI Functionality
                                </h4>
                                <p className="text-slate-500 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                                    Add smart assistants, automation and AI features.
                                </p>
                            </div>
                        </div>

                        {/* 05. Scalable Architecture */}
                        <div className="cap-card p-6 lg:p-7 xl:p-8 flex flex-col justify-between cursor-pointer">
                            <div>
                                <div className="flex items-start justify-between">
                                    {/* Icon Box: Lifts and turns blue on hover */}
                                    <div className="cap-icon-box w-12 h-12 rounded-xl bg-white border border-[#E2D9CC] shadow-xs flex items-center justify-center p-2.5">
                                        <svg className="cap-svg w-7 h-7" viewBox="0 0 36 36" fill="none">
                                            <path
                                                d="M18 5C14.7 5 12 7.5 11.5 10.6C8.4 11 6 13.7 6 17C6 20.6 8.9 23.5 12.5 23.5H23.5C26.5 23.5 29 21 29 18C29 15.2 26.9 12.9 24.2 12.6C23.6 8.3 20.1 5 18 5Z"
                                                fill="#60A5FA"
                                            />
                                            <path d="M18 10L14 15H17V20H19V15H22L18 10Z" fill="white" />
                                            <rect x="9" y="24" width="18" height="3.5" rx="1.5" fill="#2563EB" />
                                            <circle cx="12" cy="25.75" r="0.75" fill="#4ADE80" />
                                            <circle cx="15" cy="25.75" r="0.75" fill="#93C5FD" />
                                            <rect x="9" y="28.5" width="18" height="3.5" rx="1.5" fill="#1E40AF" />
                                            <circle cx="12" cy="30.25" r="0.75" fill="#4ADE80" />
                                            <circle cx="15" cy="30.25" r="0.75" fill="#93C5FD" />
                                        </svg>
                                    </div>
                                    <span className="cap-arrow text-slate-300 text-sm transition-transform duration-300">
                                        ↗
                                    </span>
                                </div>
                                <h4 className="cap-title font-display font-bold text-base text-[#07142F] mt-5 mb-2 tracking-tight transition-colors duration-300">
                                    Scalable Architecture
                                </h4>
                                <p className="text-slate-500 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                                    Build flexible systems that can grow with your business.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Attached Bottom Pill (Warm White with refined borders) */}
                <div className="flex flex-col items-center -mt-4 relative z-10">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#FAF9F5] border border-[#E2D9CC] shadow-[0_4px_16px_rgba(7,20,47,0.05)] hover:bg-white hover:border-[#075BFA]/60 hover:shadow-md transition-all duration-300 text-xs sm:text-sm group"
                    >
                        <span className="text-slate-600 font-medium">Have a project in mind?</span>
                        <span className="text-[#075BFA] font-bold inline-flex items-center gap-1 group-hover:underline">
                            Let&apos;s build it together
                            <span className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300">↗</span>
                        </span>
                    </Link>
                    <p className="mt-3 text-slate-400 hover:text-slate-600 transition-colors text-xs text-center font-sans">
                        Interested in a custom build? <Link href="/contact" className="underline hover:text-[#075BFA]">Send an inquiry.</Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
