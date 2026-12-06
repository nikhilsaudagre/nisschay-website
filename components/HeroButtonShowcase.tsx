"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroButtonShowcase() {
    return (
        <div 
            className="w-full min-h-screen py-16 px-4 sm:px-8 flex flex-col items-center justify-center select-none"
            style={{
                background: "linear-gradient(180deg, rgb(3, 10, 26) 0%, rgb(5, 22, 60) 24%, rgb(8, 48, 136) 48%, rgb(7, 91, 250) 68%, rgb(56, 189, 248) 79%, rgb(186, 230, 253) 89%, rgb(224, 242, 254) 95%, var(--site-bg) 100%)",
            }}
        >
            <div className="max-w-4xl w-full text-center mb-12">
                <span className="text-xs font-mono font-bold tracking-[0.2em] text-sky-200 uppercase">
                    HERO CTA COLOR EXPLORATION
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-display mt-2 drop-shadow-md">
                    Choose Your Hero Button Style
                </h1>
                <p className="text-sm sm:text-base text-blue-100/90 mt-2">
                    Visual comparison rendered directly over your new radiant blue gradient
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
                {/* Option 1: Crisp Pure White + Frosted Glass */}
                <div className="p-7 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md flex flex-col items-center text-center shadow-xl">
                    <span className="text-xs font-bold text-sky-300 font-mono tracking-wider uppercase mb-2">
                        OPTION 1 · SIGNATURE
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mb-1">
                        Crisp Pure White
                    </h3>
                    <p className="text-xs text-blue-100/80 mb-6 max-w-xs">
                        Maximum contrast and premium luxury feel (Tasteskill &amp; Linear style).
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                        <button className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-sky-50 text-[#07142F] text-sm font-bold font-outfit rounded-full shadow-[0_8px_20px_rgba(3,10,26,0.35)] flex items-center justify-center gap-2">
                            <span>Discuss Your Project</span>
                            <ArrowRight className="w-4 h-4 text-[#075BFA]" />
                        </button>
                        <button className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold font-outfit rounded-full border border-white/25 backdrop-blur-md">
                            Explore Services
                        </button>
                    </div>
                </div>

                {/* Option 2: Obsidian Midnight Navy */}
                <div className="p-7 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md flex flex-col items-center text-center shadow-xl">
                    <span className="text-xs font-bold text-sky-300 font-mono tracking-wider uppercase mb-2">
                        OPTION 2 · HIGH-TECH
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mb-1">
                        Obsidian Midnight
                    </h3>
                    <p className="text-xs text-blue-100/80 mb-6 max-w-xs">
                        Deep midnight pill with glowing cyan rim for an authoritative tech look.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                        <button className="w-full sm:w-auto px-6 py-3 bg-[#030919] hover:bg-[#06122d] text-white text-sm font-bold font-outfit rounded-full border border-[#38BDF8]/40 shadow-[0_8px_24px_rgba(7,91,250,0.35)] flex items-center justify-center gap-2">
                            <span>Discuss Your Project</span>
                            <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                        </button>
                        <button className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-sky-50 text-[#07142F] text-sm font-semibold font-outfit rounded-full shadow-md">
                            Explore Services
                        </button>
                    </div>
                </div>

                {/* Option 3: Glowing Electric Blue */}
                <div className="p-7 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md flex flex-col items-center text-center shadow-xl">
                    <span className="text-xs font-bold text-sky-300 font-mono tracking-wider uppercase mb-2">
                        OPTION 3 · BRAND FOCUS
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mb-1">
                        Glowing Electric Blue
                    </h3>
                    <p className="text-xs text-blue-100/80 mb-6 max-w-xs">
                        Signature Nisschay blue with an intense neon ambient shadow.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                        <button className="w-full sm:w-auto px-6 py-3 bg-[#075BFA] hover:bg-[#0047d6] text-white text-sm font-bold font-outfit rounded-full border border-white/30 shadow-[0_8px_25px_rgba(7,91,250,0.55)] flex items-center justify-center gap-2">
                            <span>Discuss Your Project</span>
                            <ArrowRight className="w-4 h-4 text-white" />
                        </button>
                        <button className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-sky-50 text-[#07142F] text-sm font-semibold font-outfit rounded-full shadow-md">
                            Explore Services
                        </button>
                    </div>
                </div>

                {/* Option 4: Warm Sunset Amber */}
                <div className="p-7 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md flex flex-col items-center text-center shadow-xl">
                    <span className="text-xs font-bold text-amber-300 font-mono tracking-wider uppercase mb-2">
                        OPTION 4 · HIGH CONVERSION
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mb-1">
                        Warm Sunset Amber
                    </h3>
                    <p className="text-xs text-blue-100/80 mb-6 max-w-xs">
                        Complementary color pop that commands attention immediately.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                        <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#07142F] text-sm font-black font-outfit rounded-full shadow-[0_8px_24px_rgba(245,158,11,0.4)] flex items-center justify-center gap-2">
                            <span>Discuss Your Project</span>
                            <ArrowRight className="w-4 h-4 text-[#07142F]" />
                        </button>
                        <button className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold font-outfit rounded-full border border-white/25 backdrop-blur-md">
                            Explore Services
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
