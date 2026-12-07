"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { Caveat } from "next/font/google";
import { 
    FiArrowRight, 
    FiGlobe, 
    FiCode, 
    FiCpu, 
    FiTrendingUp, 
    FiServer,
    FiCheckCircle, 
    FiCompass,
    FiFeather,
    FiTool,
    FiLayers,
    FiCheck,
    FiClock,
    FiShield
} from "react-icons/fi";
import { LuCalendar } from "react-icons/lu";
import AboutMeetNisschaySection from "@/components/AboutMeetNisschaySection";
import ScrollRevealSection from "@/components/ScrollRevealSection";

const caveat = Caveat({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

// ==========================================
// SCRAPBOOK TACTILE CRAFT COMPONENTS
// ==========================================

// Translucent warm kraft masking tape with organic torn ends, realistic wrinkles & natural depth
function ScrapbookTape({ 
    className = "", 
    angle = 0,
    style = {} 
}: { 
    className?: string; 
    angle?: number;
    style?: React.CSSProperties 
}) {
    return (
        <div
            className={`pointer-events-none z-20 ${className}`}
            style={{
                transform: angle ? `rotate(${angle}deg)` : undefined,
                // Organic hand-torn jagged fibrous edges on both left and right ends
                clipPath: "polygon(0% 14%, 1.2% 5%, 2.2% 18%, 1.6% 2%, 3.2% 0%, 96.8% 0%, 98.2% 8%, 99.2% 2%, 100% 14%, 98.6% 36%, 100% 50%, 98.4% 68%, 100% 86%, 98.2% 98%, 96.8% 100%, 3.2% 100%, 1.8% 92%, 0% 96%, 1.2% 78%, 0% 64%, 1.4% 45%, 0% 30%)",
                // Warm semi-translucent kraft masking tape with subtle diagonal wrinkle reflection
                backgroundImage: `
                    linear-gradient(116deg, transparent 40%, rgba(255,255,255,0.48) 46%, rgba(200,180,140,0.3) 48%, transparent 54%),
                    linear-gradient(108deg, rgba(235, 220, 192, 0.75) 0%, rgba(246, 237, 218, 0.86) 22%, rgba(230, 212, 180, 0.70) 52%, rgba(242, 230, 206, 0.82) 100%)
                `,
                backgroundColor: "rgba(238, 224, 196, 0.78)",
                borderTop: "1px solid rgba(255, 255, 255, 0.65)",
                borderBottom: "1px solid rgba(190, 168, 128, 0.55)",
                filter: "drop-shadow(0 2px 3px rgba(35, 25, 12, 0.16))",
                backdropFilter: "blur(0.5px)",
                ...style,
            }}
            aria-hidden="true"
        />
    );
}

// Realistic Kraft Masking Tape (matching Services Section realistic sticky notes)
function TopMaskingTape({ className = "", angle = -0.5 }: { className?: string; angle?: number }) {
    return (
        <div 
            className={`absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 sm:w-28 h-6 sm:h-7 pointer-events-none z-30 ${className}`}
            style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
            aria-hidden="true"
        >
            {/* Natural soft contact shadow underneath tape */}
            <div 
                className="absolute inset-x-1.5 bottom-0 h-2 bg-amber-950/15 blur-[1.5px] rounded-full" 
            />
            
            {/* Kraft Tape body with torn serrated ends and crepe texture */}
            <div 
                className="w-full h-full border-t border-white/50 border-b border-[#c2af8a]/40 shadow-[0_1px_4px_rgba(7,20,47,0.08)] opacity-95"
                style={{
                    clipPath: "polygon(0% 20%, 1.2% 4%, 98.8% 5%, 100% 22%, 98.6% 40%, 100% 60%, 98.8% 78%, 100% 96%, 97% 95%, 3% 96%, 0% 80%, 1.2% 60%, 0% 40%)",
                    background: "linear-gradient(108deg, rgba(235,220,188,0.85) 0%, rgba(246,238,220,0.92) 22%, rgba(255,255,255,0.65) 28%, rgba(232,216,182,0.88) 50%, rgba(244,234,212,0.92) 80%, rgba(228,210,175,0.86) 100%)",
                }}
            >
                {/* Micro crepe stripes */}
                <div 
                    className="w-full h-full opacity-20"
                    style={{
                        backgroundImage: "repeating-linear-gradient(90deg, rgba(160,130,80,0.3) 0px, rgba(160,130,80,0.3) 1px, transparent 1px, transparent 4px)",
                    }}
                />
            </div>
        </div>
    );
}

// Realistic thin silver metal paperclip with 3D cylindrical wire reflection, highlights & shadow
function RealisticPaperclip({ className = "" }: { className?: string }) {
    return (
        <svg
            className={`pointer-events-none select-none ${className}`}
            width="24"
            height="50"
            viewBox="0 0 24 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                {/* 3D Cylindrical silver wire gradient */}
                <linearGradient id="silverWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="20%" stopColor="#94a3b8" />
                    <stop offset="45%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#cbd5e1" />
                    <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                {/* Soft ambient drop shadow for realistic paper clamping depth */}
                <filter id="clipShadow" x="-20%" y="-10%" width="150%" height="130%">
                    <feDropShadow dx="0.8" dy="2.2" stdDeviation="1.5" floodColor="#07142F" floodOpacity="0.28" />
                </filter>
            </defs>

            {/* Realistic Paperclip Shape with Silver Metal Shader & Shadow */}
            <g filter="url(#clipShadow)">
                {/* Dark contact shadow behind wire */}
                <path
                    d="M 7.5 12 V 37 C 7.5 41.5, 11 45, 15.5 45 C 20 45, 20.5 41.5, 20.5 37 V 7.5 C 20.5 3.5, 17 1.5, 12 1.5 C 7 1.5, 2.5 4, 2.5 9 V 39"
                    stroke="#1e293b"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.3"
                />
                {/* Main Silver Metallic Wire */}
                <path
                    d="M 7.5 12 V 37 C 7.5 41.5, 11 45, 15.5 45 C 20 45, 20.5 41.5, 20.5 37 V 7.5 C 20.5 3.5, 17 1.5, 12 1.5 C 7 1.5, 2.5 4, 2.5 9 V 39"
                    stroke="url(#silverWireGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                {/* Specular White Core Highlight */}
                <path
                    d="M 7.5 13 V 36.5 C 7.5 40.5, 11 44, 15.5 44 C 19.5 44, 20 40.5, 20 36.5 V 8 C 20 4, 16.5 2.2, 12 2.2 C 7.5 2.2, 3.2 4.5, 3.2 9.5 V 38.5"
                    stroke="#ffffff"
                    strokeWidth="0.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.9"
                />
            </g>
        </svg>
    );
}

// Realistic 3D Organic Corner Curl component (matching Services sticky notes design)
function RealisticCornerCurl({ undersideColor }: { undersideColor: string }) {
    return (
        <div 
            className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none z-20 overflow-hidden" 
            aria-hidden="true"
        >
            {/* Soft curved contact shadow cast by the lifted paper curl on the surface */}
            <div 
                className="absolute bottom-0 right-0 w-11 h-11 bg-slate-900/18 blur-[3px] rounded-tl-[100%]"
                style={{ transform: "translate(1.5px, 1.5px)" }}
            />
            
            {/* Shaded cavity under the fold */}
            <div 
                className="absolute bottom-0 right-0 w-0 h-0 border-b-[40px] border-b-black/16 border-l-[40px] border-l-transparent" 
            />
            
            {/* The rolled paper underside flap with subtle curved highlight */}
            <div 
                className="absolute bottom-0 right-0 w-0 h-0 border-t-[38px] border-r-[38px] border-r-transparent filter drop-shadow-[0_2px_4px_rgba(7,20,47,0.18)]"
                style={{ 
                    borderTopColor: undersideColor,
                }}
            />
            
            {/* Natural lighting rim along the curved roll edge */}
            <div 
                className="absolute bottom-0 right-0 w-0 h-0 border-t-[38px] border-t-white/50 border-r-[38px] border-r-transparent"
                style={{ transform: "scale(0.95)" }}
            />
        </div>
    );
}

// Hand-drawn curved connection arrow
function HandwrittenCurveArrow({ className = "", text = "" }: { className?: string; text?: string }) {
    return (
        <div className={`inline-flex flex-col items-center select-none pointer-events-none ${className}`}>
            {text && (
                <span className={`${caveat.className} text-base sm:text-lg text-[#075BFA] font-bold tracking-wide -mb-1`}>
                    {text}
                </span>
            )}
            <svg
                width="84"
                height="32"
                viewBox="0 0 84 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="M6 14 C 28 4, 54 6, 76 22"
                    stroke="#075BFA"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeDasharray="3 3.5"
                />
                <path
                    d="M66 21 L 78 23 L 73 12"
                    stroke="#075BFA"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
}

// Artisanal studio stamp (crimson ink with studio resolve mark)
function AtelierStamp({ className = "" }: { className?: string }) {
    return (
        <div
            className={`inline-flex flex-col items-center justify-center p-2 rounded-full border-2 border-dashed border-[#b91c1c]/75 text-[#b91c1c] rotate-[-7deg] opacity-85 select-none mix-blend-multiply pointer-events-none ${className}`}
            aria-hidden="true"
        >
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full border border-[#b91c1c]/60 flex flex-col items-center justify-center p-1 text-center">
                <span className="text-[8px] font-mono font-bold tracking-widest uppercase text-[#b91c1c]/80">
                    ATELIER
                </span>
                <span className="text-xs sm:text-sm font-bold font-mono tracking-widest uppercase text-[#b91c1c]">
                    NISSCHAY
                </span>
                <span className="text-[7px] font-mono tracking-wider opacity-85">
                    STUDIO RESOLVE
                </span>
                <span className="text-[6.5px] font-mono tracking-widest text-[#b91c1c]/70">
                    EST. 2026
                </span>
            </div>
        </div>
    );
}

// Dual washi tape corner anchors for the cover card with realistic amber sheen & contact shadows
function HeroDualCornerTapes() {
    return (
        <>
            {/* Top-Left Corner Washi Tape */}
            <div
                className="absolute -top-2.5 -left-2.5 xs:-top-3 xs:-left-3 sm:-top-5 sm:-left-4 w-20 xs:w-24 sm:w-36 lg:w-40 h-5 sm:h-7 lg:h-8 pointer-events-none z-30 -rotate-[18deg] xs:-rotate-[22deg] sm:-rotate-[28deg] lg:-rotate-[32deg]"
                aria-hidden="true"
            >
                <div
                    className="w-full h-full backdrop-blur-[1.5px] border-t border-white/85 border-b border-[#c4b397]/75 shadow-[0_2px_6px_rgba(7,20,47,0.16),0_1px_2px_rgba(7,20,47,0.1)]"
                    style={{
                        clipPath: "polygon(0% 12%, 1.2% 0%, 98.8% 2%, 100% 10%, 99% 90%, 98% 100%, 1.5% 98%, 0% 88%)",
                        background: "linear-gradient(115deg, rgba(228,214,184,0.82) 0%, rgba(246,239,224,0.92) 25%, rgba(255,255,255,0.7) 30%, rgba(228,214,184,0.84) 55%, rgba(242,233,215,0.92) 85%, rgba(225,210,180,0.85) 100%)",
                    }}
                />
            </div>

            {/* Top-Right Corner Washi Tape */}
            <div
                className="absolute -top-2.5 -right-2.5 xs:-top-3 xs:-right-3 sm:-top-5 sm:-right-4 w-20 xs:w-24 sm:w-36 lg:w-40 h-5 sm:h-7 lg:h-8 pointer-events-none z-30 rotate-[18deg] xs:rotate-[22deg] sm:rotate-[28deg] lg:rotate-[32deg]"
                aria-hidden="true"
            >
                <div
                    className="w-full h-full backdrop-blur-[1.5px] border-t border-white/85 border-b border-[#c4b397]/75 shadow-[0_2px_6px_rgba(7,20,47,0.16),0_1px_2px_rgba(7,20,47,0.1)]"
                    style={{
                        clipPath: "polygon(0% 10%, 1.5% 2%, 98.8% 0%, 100% 12%, 99% 88%, 98.5% 98%, 1.2% 100%, 0% 90%)",
                        background: "linear-gradient(115deg, rgba(228,214,184,0.82) 0%, rgba(246,239,224,0.92) 25%, rgba(255,255,255,0.7) 30%, rgba(228,214,184,0.84) 55%, rgba(242,233,215,0.92) 85%, rgba(225,210,180,0.85) 100%)",
                    }}
                />
            </div>
        </>
    );
}

// Subtle physical paper contact shadow
function PaperContactShadow() {
    return (
        <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
            <div className="absolute top-0 inset-x-8 h-4 bg-amber-950/[0.04] blur-[3px]" />
            <div className="absolute -bottom-3 right-4 sm:right-8 w-2/5 h-10 sm:h-12 bg-amber-950/16 blur-[10px] rounded-[50%] transform rotate-[2.4deg] origin-bottom-right" />
            <div className="absolute -bottom-3 left-4 sm:left-8 w-2/5 h-10 sm:h-12 bg-amber-950/14 blur-[10px] rounded-[50%] transform -rotate-[2.4deg] origin-bottom-left" />
            <div className="absolute inset-x-6 bottom-0 h-16 shadow-[0_16px_36px_-6px_rgba(7,20,47,0.09)]" />
        </div>
    );
}

// Reusable chapter eyebrow with pulse dot and mono uppercase tracking
function ChapterEyebrow({ label }: { label: string }) {
    return (
        <div className="inline-flex items-center justify-center gap-2.5">
            <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#075BFA] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#075BFA]" />
            </span>
            <span className="w-6 h-[2px] bg-[#075BFA]/60" aria-hidden="true" />
            <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                {label}
            </span>
        </div>
    );
}

// ==========================================
// MAIN COMPONENT
// ==========================================
export default function AboutSection({
    showLearnMore = true,
    isStandalone = false,
}: {
    showLearnMore?: boolean;
    isStandalone?: boolean;
} = {}) {
    const rawReduceMotion = useReducedMotion();
    const [hasMounted, setHasMounted] = useState(false);
    useEffect(() => {
        setHasMounted(true);
    }, []);
    const shouldReduceMotion = hasMounted && Boolean(rawReduceMotion);
    const heroTrackRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress: heroScrollProgress } = useScroll({
        target: heroTrackRef,
        offset: ["start start", "end end"],
    });
    const smoothHeroProgress = useSpring(heroScrollProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.35,
    });

    // Stage 1 (0.02 -> 0.34): Top & bottom curtains part from the exact middle
    const topCurtainY = useTransform(smoothHeroProgress, [0.02, 0.34], ["0%", "-105%"]);
    const bottomCurtainY = useTransform(smoothHeroProgress, [0.02, 0.34], ["0%", "105%"]);
    const curtainShadowOpacity = useTransform(smoothHeroProgress, [0.01, 0.16, 0.33], [0, 1, 0]);
    const scrollHintOpacity = useTransform(smoothHeroProgress, [0, 0.08], [1, 0]);

    // Stage 2 (0.06 -> 0.54): Editorial "Nisschay" Meaning section appears, holds, then fades out cleanly
    const meaningScale = useTransform(smoothHeroProgress, [0.06, 0.30, 0.44, 0.54], [0.94, 1, 1, 0.96]);
    const meaningOpacity = useTransform(smoothHeroProgress, [0.06, 0.24, 0.42, 0.54], [0, 1, 1, 0]);
    const meaningY = useTransform(smoothHeroProgress, [0.42, 0.54], [0, -32]);

    // Stage 3 (0.64 -> 0.82): "Built with a purpose." reveals strictly after Stage 2 is completely gone
    const purposeOpacity = useTransform(smoothHeroProgress, [0.64, 0.82], [0, 1]);
    const purposeY = useTransform(smoothHeroProgress, [0.64, 0.82], [40, 0]);
    const purposeScale = useTransform(smoothHeroProgress, [0.64, 0.82], [0.96, 1]);

    // 3D Parallax Tilt for Cover Paper
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mouseXSpring = useSpring(mouseX, { stiffness: 160, damping: 24 });
    const mouseYSpring = useSpring(mouseY, { stiffness: 160, damping: 24 });
    const tiltRotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["2deg", "-2deg"]);
    const tiltRotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

    const handlePaperMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width - 0.5;
        const yPct = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(xPct);
        mouseY.set(yPct);
    };

    const handlePaperMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    // Shared reveal animation helper
    const fadeInProps = (delay = 0) => shouldReduceMotion ? {} : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-50px" },
        transition: { duration: 0.55, delay, ease: "easeOut" as const },
    };

    return (
        <section
            id="about"
            className={`relative w-full overflow-x-clip bg-transparent text-[#07142F] scroll-mt-24 sm:scroll-mt-28 lg:scroll-mt-32 ${
                isStandalone ? "pt-2 sm:pt-3 lg:pt-4 pb-20 sm:pb-28 lg:pb-36" : "py-20 sm:py-28 lg:py-36"
            }`}
        >
            {/* Global Fine Paper Grain Overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-multiply z-0"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='scrapbookNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23scrapbookNoise)'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "repeat",
                }}
                aria-hidden="true"
            />

            {/* ========================================================
                OPENING — MONUMENTAL NISSCHAY HERO THAT OPENS FROM THE MIDDLE
                REVEALING THE EDITORIAL MEANING & PURPOSE SECTIONS (ALL SCREENS)
            ======================================================== */}
            <div id="meaning-behind-the-name" className="relative z-10 w-full select-none mb-10 sm:mb-16 lg:mb-20">
                {/* UNIFIED RESPONSIVE 3-STAGE CENTER-SPLIT CURTAIN REVEAL */}
                <div ref={heroTrackRef} className={shouldReduceMotion ? "relative w-full" : "relative h-[270vh] lg:h-[310vh] w-full"}>
                    <div className={shouldReduceMotion ? "relative w-full space-y-16 py-12 bg-[var(--site-bg)]" : "sticky top-0 h-screen w-full overflow-hidden bg-[var(--site-bg)]"}>
                        {/* LAYER 0A (STAGE 2): Revealed Editorial "Nisschay" Meaning Section */}
                        <motion.div
                            style={
                                shouldReduceMotion
                                    ? { opacity: 1, transform: "none" }
                                    : {
                                          scale: meaningScale,
                                          opacity: meaningOpacity,
                                          y: meaningY,
                                          willChange: "transform, opacity",
                                      }
                            }
                            className={shouldReduceMotion ? "relative w-full min-h-[62svh] flex flex-col justify-center items-center px-5 sm:px-8 xl:px-14" : "absolute inset-0 z-10 h-full w-full flex flex-col justify-center items-center px-5 sm:px-8 xl:px-14 overflow-hidden pointer-events-none"}
                        >
                            <div className="w-full max-w-[1160px] mx-auto text-left">
                                {/* Giant Solid Blue "Nisschay" Display Title */}
                                <h2
                                    className="font-display font-black tracking-[-0.04em] leading-[0.92] text-[#0047E8] select-none mb-5 sm:mb-8 xl:mb-10"
                                    style={{ fontSize: "clamp(3.6rem, 14.5vw, 13.5rem)" }}
                                >
                                    Nisschay
                                </h2>

                                {/* 2-Column Editorial Meaning Row */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-5 sm:gap-8 xl:gap-12">
                                    {/* Left Column: Blue Rule + Bold Statement */}
                                    <div className="lg:col-span-6 pr-0 lg:pr-4">
                                        <div className="w-10 sm:w-11 h-[2.5px] bg-[#075BFA] rounded-full mb-3.5 sm:mb-5" aria-hidden="true" />
                                        <p className="text-xl sm:text-2xl xl:text-[32px] font-bold text-[#07142F] leading-[1.24] tracking-[-0.02em]">
                                            A firm decision, determination and a clear purpose.
                                        </p>
                                    </div>

                                    {/* Right Column: Hairline Divider + Supporting Copy */}
                                    <div className="lg:col-span-6 border-t pt-4 lg:border-t-0 lg:pt-1 lg:border-l border-slate-200 lg:pl-10 xl:pl-12">
                                        <p className="text-sm sm:text-base xl:text-[19px] text-slate-600 leading-[1.65] font-normal max-w-[460px]">
                                            Nisschay represents the drive to move from ideas to action — with clarity, focus and a commitment to create real impact.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Subtle Fading Bottom Watermark matching reference */}
                            {!shouldReduceMotion && (
                                <div
                                    className="absolute -bottom-5 sm:-bottom-8 lg:-bottom-10 inset-x-0 text-center font-display font-black tracking-[-0.04em] leading-[0.82] select-none pointer-events-none"
                                    style={{
                                        fontSize: "clamp(4.5rem, 16vw, 15rem)",
                                        background:
                                            "linear-gradient(180deg, rgba(7, 91, 250, 0.22) 0%, rgba(255, 255, 255, 0) 92%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                    }}
                                    aria-hidden="true"
                                >
                                    Nisschay
                                </div>
                            )}
                        </motion.div>

                        {/* LAYER 0B (STAGE 3): "Built with a purpose. Driven by determination." */}
                        <motion.div
                            style={
                                shouldReduceMotion
                                    ? { opacity: 1, transform: "none" }
                                    : {
                                          opacity: purposeOpacity,
                                          y: purposeY,
                                          scale: purposeScale,
                                          willChange: "transform, opacity",
                                      }
                            }
                            className={shouldReduceMotion ? "relative w-full min-h-[62svh] flex flex-col justify-center items-center px-5 sm:px-8 xl:px-14 border-t border-slate-200/70 pt-12" : "absolute inset-0 z-10 h-full w-full flex flex-col justify-center items-center px-5 sm:px-8 xl:px-14 overflow-hidden"}
                        >
                            <div className="w-full max-w-[1160px] mx-auto text-left">
                                {/* Giant 2-Line Bold Blue Display Heading */}
                                <h2
                                    className="font-display font-black tracking-[-0.035em] leading-[1.06] text-[#0047E8] select-none mb-6 sm:mb-10 xl:mb-12"
                                    style={{ fontSize: "clamp(2.25rem, 6.4vw, 5.6rem)" }}
                                >
                                    Built with a purpose.
                                    <br />
                                    Driven by determination.
                                </h2>

                                {/* 2-Column Editorial Details Row */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-5 sm:gap-8 xl:gap-12">
                                    {/* Left Column: Vertical Blue Accent Bar + Copy */}
                                    <div className="lg:col-span-7 flex items-stretch gap-4 sm:gap-5 pr-0 lg:pr-4">
                                        <div className="w-[2.5px] bg-[#075BFA] rounded-full shrink-0" aria-hidden="true" />
                                        <p className="text-sm sm:text-lg xl:text-[22px] text-[#07142F] leading-[1.55] font-normal">
                                            <strong className="font-bold text-[#07142F]">
                                                Established in{" "}
                                                <span className="text-[#075BFA]">2025</span>,
                                            </strong>{" "}
                                            Nisschay was built around a simple purpose: helping businesses move forward through thoughtful technology, custom software and digital innovation.
                                        </p>
                                    </div>

                                    {/* Right Column: Hairline Divider + SINCE 2025 */}
                                    <div className="lg:col-span-5 border-t pt-4 lg:border-t-0 lg:border-l border-slate-200 lg:pl-10 xl:pl-12 lg:py-2">
                                        <div className="text-xs sm:text-sm xl:text-base font-mono font-bold tracking-[0.18em] text-[#07142F] uppercase mb-1.5 sm:mb-2">
                                            SINCE 2025
                                        </div>
                                        <p className="text-xs sm:text-base xl:text-[18px] text-slate-600 leading-[1.55] font-normal max-w-[340px]">
                                            Building digital solutions for real business needs.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Subtle Fading Bottom Watermark matching reference */}
                            {!shouldReduceMotion && (
                                <div
                                    className="absolute -bottom-5 sm:-bottom-8 lg:-bottom-10 inset-x-0 text-center font-display font-black tracking-[-0.04em] leading-[0.82] select-none pointer-events-none"
                                    style={{
                                        fontSize: "clamp(4.5rem, 16vw, 15rem)",
                                        background:
                                            "linear-gradient(180deg, rgba(7, 91, 250, 0.22) 0%, rgba(255, 255, 255, 0) 92%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                    }}
                                    aria-hidden="true"
                                >
                                    Nisschay
                                </div>
                            )}
                        </motion.div>

                        {/* LAYER 1A: TOP HALF CURTAIN (Slides UP from middle on scroll) */}
                        <motion.div
                            style={
                                shouldReduceMotion
                                    ? { display: "none" }
                                    : { y: topCurtainY, clipPath: "inset(0 0 50% 0)", willChange: "transform" }
                            }
                            className="absolute inset-0 z-20 bg-[var(--site-bg)] flex flex-col items-center justify-center px-4 sm:px-8 xl:px-14 pointer-events-none"
                        >
                            <div className="flex flex-col items-center text-center w-full max-w-[1380px]">
                                <h1
                                    className="font-display font-black uppercase tracking-[-0.045em] leading-[0.86] select-none w-full text-center"
                                    style={{
                                        fontSize: "clamp(3.3rem, 16.5vw, 15rem)",
                                        background:
                                            "linear-gradient(180deg, #0047E8 0%, #075BFA 42%, #5B9BFF 74%, rgba(255, 255, 255, 0) 98%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                    }}
                                >
                                    NISSCHAY
                                </h1>
                                <p className="text-base sm:text-2xl xl:text-[32px] font-bold text-[#07142F] tracking-[-0.02em] mt-2 sm:mt-3">
                                    A decision to turn ideas into reality.
                                </p>
                                <div className="mt-6 sm:mt-8 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.22em] text-slate-400 uppercase opacity-0">
                                    SCROLL TO EXPLORE &darr;
                                </div>
                            </div>
                            {/* Subtle split edge shadow */}
                            <motion.div
                                style={{ opacity: curtainShadowOpacity }}
                                className="absolute inset-x-0 top-1/2 -translate-y-full h-3 bg-gradient-to-t from-slate-900/10 to-transparent"
                            />
                        </motion.div>

                        {/* LAYER 1B: BOTTOM HALF CURTAIN (Slides DOWN from middle on scroll) */}
                        <motion.div
                            style={
                                shouldReduceMotion
                                    ? { display: "none" }
                                    : { y: bottomCurtainY, clipPath: "inset(50% 0 0 0)", willChange: "transform" }
                            }
                            className="absolute inset-0 z-20 bg-[var(--site-bg)] flex flex-col items-center justify-center px-4 sm:px-8 xl:px-14 pointer-events-none"
                        >
                            <div className="flex flex-col items-center text-center w-full max-w-[1380px]">
                                <h1
                                    aria-hidden="true"
                                    className="font-display font-black uppercase tracking-[-0.045em] leading-[0.86] select-none w-full text-center"
                                    style={{
                                        fontSize: "clamp(3.3rem, 16.5vw, 15rem)",
                                        background:
                                            "linear-gradient(180deg, #0047E8 0%, #075BFA 42%, #5B9BFF 74%, rgba(255, 255, 255, 0) 98%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                    }}
                                >
                                    NISSCHAY
                                </h1>
                                <p className="text-base sm:text-2xl xl:text-[32px] font-bold text-[#07142F] tracking-[-0.02em] mt-2 sm:mt-3">
                                    A decision to turn ideas into reality.
                                </p>
                                <motion.div
                                    style={{ opacity: scrollHintOpacity }}
                                    className="mt-6 sm:mt-8 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.22em] text-slate-400 uppercase"
                                >
                                    SCROLL TO EXPLORE &darr;
                                </motion.div>
                            </div>
                            {/* Subtle split edge shadow */}
                            <motion.div
                                style={{ opacity: curtainShadowOpacity }}
                                className="absolute inset-x-0 top-1/2 h-3 bg-gradient-to-b from-slate-900/10 to-transparent"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Container for Remaining Chapters */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">



                {/* ========================================================
                    CHAPTERS STACK
                ======================================================== */}
                <div className="space-y-28 sm:space-y-36 lg:space-y-44">

                    <div id="why-we-exist" className="scroll-mt-28" />
                    <div id="meet-nisschay" className="scroll-mt-28" />
                    {/* ========================================================
                        SECTION 01 — MEET NISSCHAY (Company Introduction)
                    ======================================================== */}
                    <div className="w-full">
                        <ScrollRevealSection direction="right">
                            <AboutMeetNisschaySection isEmbedded={true} />
                        </ScrollRevealSection>
                    </div>

                    <div id="who-we-work-with" className="scroll-mt-28" />
                    {/* ========================================================
                        SECTION 02 — WHO WE WORK WITH
                    ======================================================== */}
                    <ScrollRevealSection direction="left">
                        <div className="w-full max-w-[1160px] mx-auto text-left">
                            {/* Signature Eyebrow Badge */}
                            <div className="inline-flex items-center gap-2.5 mb-5">
                                <span
                                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#075BFA]/15"
                                    aria-hidden="true"
                                >
                                    <span className="w-2 h-2 rounded-full bg-[#075BFA]" />
                                </span>
                                <span
                                    className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#075BFA] to-[#075BFA]/35"
                                    aria-hidden="true"
                                />
                                <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                    SECTION 02 &middot; WHO WE WORK WITH
                                </span>
                            </div>

                            {/* Bold Display Heading matching Hero Editorial System */}
                            <h2
                                className="font-display font-black tracking-[-0.035em] leading-[1.08] text-[#0047E8] mb-10 sm:mb-12"
                                style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.65rem)" }}
                            >
                                Every business has a
                                <br />
                                different starting point.
                            </h2>

                            {/* 3 Crisp Pure-White Cards with Soft Brand-Blue Top Wash */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch mb-10 sm:mb-12">
                                {/* Card 1: Startups and new businesses */}
                                <div className="group bg-white border border-slate-200 hover:border-slate-300 rounded-[26px] overflow-hidden shadow-[0_6px_24px_rgba(7,20,47,0.035)] hover:shadow-[0_14px_34px_rgba(7,20,47,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                                    <div className="h-[145px] bg-gradient-to-b from-[#EFF6FF] to-white flex items-center justify-center pt-3">
                                        <div className="relative w-[116px] h-[116px] group-hover:scale-105 transition-transform duration-300">
                                            <Image
                                                src="/images/industries/startups_light.webp"
                                                alt="3D Startup Rocket"
                                                width={140}
                                                height={140}
                                                className="w-full h-full object-contain filter drop-shadow-[0_8px_12px_rgba(7,20,47,0.12)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="px-6 sm:px-7 pt-2 pb-6 sm:pb-7 flex-1 flex flex-col justify-between">
                                        <div>
                                            <span className="text-[10.5px] font-mono tracking-[0.18em] text-[#075BFA] font-bold uppercase block mb-2">
                                                STARTING POINT 01
                                            </span>
                                            <h3 className="text-xl font-extrabold text-[#07142F] mb-2 font-display tracking-tight leading-snug">
                                                Startups and new businesses
                                            </h3>
                                            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal mb-5">
                                                Building a new idea? We help you create the digital foundation to get started.
                                            </p>
                                        </div>
                                        <div className="pt-3.5 border-t border-slate-100">
                                            <span className="text-[13px] font-bold text-[#075BFA] block">
                                                * Clean foundation from day one
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 2: Small businesses */}
                                <div className="group bg-white border border-slate-200 hover:border-slate-300 rounded-[26px] overflow-hidden shadow-[0_6px_24px_rgba(7,20,47,0.035)] hover:shadow-[0_14px_34px_rgba(7,20,47,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                                    <div className="h-[145px] bg-gradient-to-b from-[#EFF6FF] to-white flex items-center justify-center pt-3">
                                        <div className="relative w-[116px] h-[116px] group-hover:scale-105 transition-transform duration-300">
                                            <Image
                                                src="/images/industries/retail_light.webp"
                                                alt="3D Commerce Cart"
                                                width={140}
                                                height={140}
                                                className="w-full h-full object-contain filter drop-shadow-[0_8px_12px_rgba(7,20,47,0.12)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="px-6 sm:px-7 pt-2 pb-6 sm:pb-7 flex-1 flex flex-col justify-between">
                                        <div>
                                            <span className="text-[10.5px] font-mono tracking-[0.18em] text-[#075BFA] font-bold uppercase block mb-2">
                                                STARTING POINT 02
                                            </span>
                                            <h3 className="text-xl font-extrabold text-[#07142F] mb-2 font-display tracking-tight leading-snug">
                                                Small businesses
                                            </h3>
                                            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal mb-5">
                                                Looking to improve your online presence or make daily work easier? We help identify practical solutions.
                                            </p>
                                        </div>
                                        <div className="pt-3.5 border-t border-slate-100">
                                            <span className="text-[13px] font-bold text-[#075BFA] block">
                                                * Pragmatic upgrades that save time
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3: Growing businesses */}
                                <div className="group bg-white border border-slate-200 hover:border-slate-300 rounded-[26px] overflow-hidden shadow-[0_6px_24px_rgba(7,20,47,0.035)] hover:shadow-[0_14px_34px_rgba(7,20,47,0.07)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                                    <div className="h-[145px] bg-gradient-to-b from-[#EFF6FF] to-white flex items-center justify-center pt-3">
                                        <div className="relative w-[116px] h-[116px] group-hover:scale-105 transition-transform duration-300">
                                            <Image
                                                src="/images/industries/professional_services_light.webp"
                                                alt="3D Growth Chart"
                                                width={140}
                                                height={140}
                                                className="w-full h-full object-contain filter drop-shadow-[0_8px_12px_rgba(7,20,47,0.12)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="px-6 sm:px-7 pt-2 pb-6 sm:pb-7 flex-1 flex flex-col justify-between">
                                        <div>
                                            <span className="text-[10.5px] font-mono tracking-[0.18em] text-[#075BFA] font-bold uppercase block mb-2">
                                                STARTING POINT 03
                                            </span>
                                            <h3 className="text-xl font-extrabold text-[#07142F] mb-2 font-display tracking-tight leading-snug">
                                                Growing businesses
                                            </h3>
                                            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal mb-5">
                                                Need better software, automation or digital systems? We help you plan and build for your next stage.
                                            </p>
                                        </div>
                                        <div className="pt-3.5 border-t border-slate-100">
                                            <span className="text-[13px] font-bold text-[#075BFA] block">
                                                * Robust architectures ready to scale
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Audience Closing Statement with Vertical Blue Accent Bar */}
                            <div className="border-t border-slate-200 pt-6 sm:pt-7 flex items-stretch gap-4 sm:gap-5">
                                <div className="w-[2.5px] bg-[#075BFA] rounded-full shrink-0" aria-hidden="true" />
                                <p className="text-base sm:text-lg lg:text-xl font-bold text-[#07142F] leading-snug">
                                    &ldquo;We believe the right solution starts with understanding the business, not choosing technology first.&rdquo;
                                </p>
                            </div>
                        </div>
                    </ScrollRevealSection>

                    <div id="how-we-work" className="scroll-mt-28" />
                    {/* ========================================================
                        SECTION 03 — HOW WE WORK
                        (Hero-Matched Editorial Layout: 5 Process Steps + Workspace Photo)
                    ======================================================== */}
                    <ScrollRevealSection direction="right">
                        <div className="w-full max-w-[1160px] mx-auto text-left">
                            {/* Signature Eyebrow Badge */}
                            <div className="inline-flex items-center gap-2.5 mb-5">
                                <span
                                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#075BFA]/15"
                                    aria-hidden="true"
                                >
                                    <span className="w-2 h-2 rounded-full bg-[#075BFA]" />
                                </span>
                                <span
                                    className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#075BFA] to-[#075BFA]/35"
                                    aria-hidden="true"
                                />
                                <span className="text-xs font-mono font-bold tracking-[0.22em] text-[#075BFA] uppercase">
                                    SECTION 03 &middot; HOW WE WORK
                                </span>
                            </div>

                            {/* Bold Display Heading matching Hero Editorial System */}
                            <h2
                                className="font-display font-black tracking-[-0.035em] leading-[1.06] text-[#0047E8] mb-6"
                                style={{ fontSize: "clamp(2.4rem, 4.8vw, 4rem)" }}
                            >
                                Our Process
                            </h2>

                            {/* Vertical Blue Accent Bar + Subtitle */}
                            <div className="flex items-stretch gap-4 sm:gap-5 max-w-2xl mb-10 sm:mb-12">
                                <div className="w-[2.5px] bg-[#075BFA] rounded-full shrink-0" aria-hidden="true" />
                                <p className="text-base sm:text-lg font-semibold text-[#07142F] leading-relaxed">
                                    A structured and collaborative process that takes you from idea to a working solution.
                                </p>
                            </div>

                            {/* Main Grid: 5 Steps (Left) + Vertical Workspace Image (Right) */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                                {/* Left Area: 5 Process Steps in 3-col Grid */}
                                <div className="lg:col-span-8">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-9 sm:gap-y-11">
                                        {[
                                            {
                                                num: "01",
                                                title: "Understand",
                                                desc: "We learn about your business, your goals and the challenges you want to solve.",
                                                isBlue: true,
                                            },
                                            {
                                                num: "02",
                                                title: "Plan",
                                                desc: "We discuss the right approach, project scope, deliverables and expected timeline.",
                                                isBlue: false,
                                            },
                                            {
                                                num: "03",
                                                title: "Build",
                                                desc: "We design and develop the solution, keeping communication clear throughout the project.",
                                                isBlue: false,
                                            },
                                            {
                                                num: "04",
                                                title: "Launch",
                                                desc: "We test the work, prepare it for launch and help you get started.",
                                                isBlue: false,
                                            },
                                            {
                                                num: "05",
                                                title: "Improve",
                                                desc: "When further support is agreed, we help with updates and improvements as your needs change.",
                                                isBlue: false,
                                            },
                                        ].map((step) => (
                                            <div key={step.num} className="flex flex-col">
                                                <span
                                                    className={`text-5xl sm:text-[56px] font-black font-display leading-none tracking-tight ${
                                                        step.isBlue ? "text-[#075BFA]" : "text-[#07142F]"
                                                    }`}
                                                >
                                                    {step.num}
                                                </span>

                                                <h3 className="text-xl font-extrabold text-[#07142F] font-display tracking-tight mt-3">
                                                    {step.title}
                                                </h3>

                                                <div className="w-6 h-[2px] bg-[#075BFA] mt-2 mb-2.5" aria-hidden="true" />

                                                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                                                    {step.desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Area: Vertical Editorial Photograph */}
                                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                                    <div className="relative w-full max-w-sm lg:max-w-none aspect-[2/3] rounded-[26px] overflow-hidden border border-slate-200 shadow-[0_14px_36px_rgba(7,20,47,0.06)] bg-slate-100">
                                        <Image
                                            src="/nisschay_vertical_workspace.webp"
                                            alt="Nisschay workspace showing a laptop with code and digital website design."
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 45vw, 420px"
                                            className="object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollRevealSection>

                    <div id="what-we-believe" className="scroll-mt-28" />
                    {/* ========================================================
                        SECTION 04 — WHAT WE BELIEVE
                        (Hero-Matched Editorial Principles Grid)
                    ======================================================== */}
                    <ScrollRevealSection direction="left">
                        <div className="w-full py-6 sm:py-10">
                            {/* Header */}
                            <div className="mb-10 sm:mb-14">
                                <div className="inline-flex items-center gap-3 mb-5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]" />
                                    <span className="h-px w-8 bg-[#075BFA]/40" />
                                    <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                                        SECTION 04 · WHAT WE BELIEVE
                                    </span>
                                </div>
                                <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-sans tracking-[-0.03em] leading-[1.08] text-[#0047E8] max-w-3xl text-balance">
                                    The principles behind every decision.
                                </h2>
                            </div>

                            {/* Principles Architectural Bento Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-6 gap-5 lg:gap-6">
                                {[
                                    {
                                        span: "md:col-span-2",
                                        num: "PRINCIPLE 01",
                                        Icon: FiCompass,
                                        title: "Understand before building",
                                        desc: "Good solutions begin with listening and asking the right questions.",
                                        footer: "* Listen first, design second",
                                        featured: false,
                                    },
                                    {
                                        span: "md:col-span-2",
                                        num: "PRINCIPLE 02",
                                        Icon: FiFeather,
                                        title: "Keep things simple",
                                        desc: "Technology should make life easier, not more complicated.",
                                        footer: "* Clarity over complexity",
                                        featured: false,
                                    },
                                    {
                                        span: "md:col-span-2",
                                        num: "PRINCIPLE 03",
                                        Icon: FiCheckCircle,
                                        title: "Be honest and clear",
                                        desc: "Clear communication and realistic expectations matter.",
                                        footer: "* Realistic commitments",
                                        featured: false,
                                    },
                                    {
                                        span: "md:col-span-2",
                                        num: "PRINCIPLE 04",
                                        Icon: FiTool,
                                        title: "Build with purpose",
                                        desc: "Focus on solutions that address real business needs.",
                                        footer: "* Tangible business outcomes",
                                        featured: false,
                                    },
                                    {
                                        span: "md:col-span-4",
                                        num: "PRINCIPLE 05 · LONG-TERM HORIZON",
                                        Icon: FiTrendingUp,
                                        title: "Keep improving",
                                        desc: "Look for better ways to make the work more useful over time.",
                                        footer: "* Practical compounding value",
                                        tag: "MANIFESTO",
                                        featured: true,
                                    },
                                ].map(({ span, num, Icon, title, desc, footer, tag, featured }) => (
                                    <div
                                        key={num}
                                        className={`${span} rounded-[26px] border border-slate-200/90 ${featured ? "bg-gradient-to-br from-[#EFF6FF] via-white to-white" : "bg-white"} p-7 sm:p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(7,20,47,0.04)] hover:border-[#075BFA]/35 transition-colors duration-300`}
                                    >
                                        <div>
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#075BFA]/15 flex items-center justify-center shrink-0 text-[#075BFA]">
                                                        <Icon className="w-5 h-5" />
                                                    </span>
                                                    <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#075BFA]">
                                                        {num}
                                                    </span>
                                                </div>
                                                {tag && (
                                                    <span className="px-3 py-1 rounded-full bg-[#075BFA]/10 text-[#075BFA] text-[10px] font-bold tracking-[0.18em] uppercase">
                                                        {tag}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-[-0.02em] text-[#07142F] mb-3 leading-snug">
                                                {title}
                                            </h3>
                                            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                                                {desc}
                                            </p>
                                        </div>

                                        <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
                                            <span className="text-xs font-semibold tracking-wide text-[#075BFA]">
                                                {footer}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollRevealSection>

                    {/* ========================================================
                        FINAL SECTION — CTA BANNER
                        (Single-Colour Hero-Matched Editorial Banner)
                    ======================================================== */}
                    <ScrollRevealSection direction="right">
                        <div className="relative w-full rounded-[28px] sm:rounded-[32px] bg-[#075BFA] px-7 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16 overflow-hidden shadow-[0_24px_60px_rgba(7,91,250,0.22)]">
                            {/* Subtle single-hue depth glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-28 -right-20 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_70%)]"
                            />
                            {/* Subtle architectural watermark */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none select-none absolute -bottom-2 right-6 sm:right-10"
                            >
                                <span className="block text-[88px] sm:text-[130px] lg:text-[150px] leading-[0.85] font-extrabold tracking-[-0.04em] text-white/[0.08]">
                                    nisschay
                                </span>
                            </div>

                            <div className="relative z-10 max-w-3xl">
                                <div className="inline-flex items-center gap-3 mb-5 sm:mb-6">
                                    <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.2)]" />
                                    <span className="h-px w-8 bg-white/45" />
                                    <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-white/95">
                                        START YOUR PROJECT
                                    </span>
                                </div>

                                <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold font-sans tracking-[-0.03em] leading-[1.08] text-white mb-5 text-balance">
                                    Let&apos;s build your next website, web app, or AI tool.
                                </h2>

                                <p className="text-base sm:text-lg leading-relaxed text-white/90 max-w-2xl mb-8">
                                    Tell us what your business needs, and we will build fast, reliable software to help you grow.
                                </p>

                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                                    <Link
                                        href="/contact"
                                        className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white hover:bg-blue-50 text-[#075BFA] text-sm font-bold font-sans rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
                                    >
                                        <span>Start a Project</span>
                                        <FiArrowRight size={15} />
                                    </Link>
                                    {showLearnMore && (
                                        <Link
                                            href="/services"
                                            className="min-h-[46px] inline-flex items-center justify-center px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold font-sans rounded-full border border-white/35 transition-all duration-200 active:scale-95"
                                        >
                                            Explore Our Services
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </ScrollRevealSection>

                </div>

            </div>
        </section>
    );
}
