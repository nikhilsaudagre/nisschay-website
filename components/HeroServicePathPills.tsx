"use client";

import React, { useEffect, useState } from "react";

interface PillTarget {
    sourceId: string;
    targetId: string;
    labelLine1: string;
    labelLine2: string;
    arcX: number;
    iconType: "web" | "webapp" | "code" | "ai" | "scale";
}

const PILL_TARGETS: PillTarget[] = [
    {
        sourceId: "hero-pill-1",
        targetId: "service-card-website-development",
        labelLine1: "Website",
        labelLine2: "Development",
        arcX: -120,
        iconType: "web",
    },
    {
        sourceId: "hero-pill-2",
        targetId: "service-card-web-app-development",
        labelLine1: "Web",
        labelLine2: "Applications",
        arcX: -35,
        iconType: "webapp",
    },
    {
        sourceId: "hero-pill-3",
        targetId: "service-card-custom-software",
        labelLine1: "Custom",
        labelLine2: "Development",
        arcX: 115,
        iconType: "code",
    },
    {
        sourceId: "hero-pill-4",
        targetId: "service-card-ai-development",
        labelLine1: "AI &",
        labelLine2: "Automation",
        arcX: -155,
        iconType: "ai",
    },
    {
        sourceId: "hero-pill-5",
        targetId: "service-card-cloud-devops",
        labelLine1: "Scalable",
        labelLine2: "IT Solutions",
        arcX: 145,
        iconType: "scale",
    },
];

interface MeasuredPair {
    startX: number;
    startY: number;
    endX: number;
    endDocY: number;
    travelEndScroll: number;
}

function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function PillIcon({ type }: { type: PillTarget["iconType"] }) {
    if (type === "web") {
        return (
            <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        );
    }
    if (type === "webapp") {
        return (
            <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
            </svg>
        );
    }
    if (type === "code") {
        return (
            <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        );
    }
    if (type === "ai") {
        return (
            <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <rect x="9" y="9" width="6" height="6" />
                <line x1="9" y1="1" x2="9" y2="4" />
                <line x1="15" y1="1" x2="15" y2="4" />
                <line x1="9" y1="20" x2="9" y2="23" />
                <line x1="15" y1="20" x2="15" y2="23" />
                <line x1="20" y1="9" x2="23" y2="9" />
                <line x1="20" y1="14" x2="23" y2="14" />
                <line x1="1" y1="9" x2="4" y2="9" />
                <line x1="1" y1="14" x2="4" y2="14" />
            </svg>
        );
    }
    return (
        <svg className="w-4 h-4 text-[#075BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
        </svg>
    );
}

export default function HeroServicePathPills() {
    const [pairs, setPairs] = useState<MeasuredPair[] | null>(null);
    const [scrollY, setScrollY] = useState(0);
    const [maxTravelScroll, setMaxTravelScroll] = useState(950);

    useEffect(() => {
        const measure = () => {
            if (window.innerWidth < 768) {
                setPairs(null);
                return;
            }
            const currScroll = window.scrollY;
            const measured: MeasuredPair[] = [];

            for (const item of PILL_TARGETS) {
                const src = document.getElementById(item.sourceId);
                const tgt = document.getElementById(item.targetId);
                if (!src || !tgt) return;

                const srcRect = src.getBoundingClientRect();
                const tgtRect = tgt.getBoundingClientRect();

                // Hero is sticky at top-0 when scrollY=0, so srcRect at scrollY=0 is its anchor;
                // approximate clean anchor at current viewport if near top, or offset
                const startX = srcRect.left + srcRect.width / 2;
                const startY = srcRect.top + srcRect.height / 2;

                // Target landing spot: near the icon+title pill of the service card (approx 72% down card)
                const endX = tgtRect.left + Math.min(tgtRect.width * 0.38, 150);
                const endDocY = tgtRect.top + currScroll + tgtRect.height * 0.72;
                const travelEndScroll = Math.max(520, endDocY - window.innerHeight * 0.65);

                measured.push({ startX, startY, endX, endDocY, travelEndScroll });
            }

            if (measured.length === PILL_TARGETS.length) {
                setPairs(measured);
                const maxEnd = Math.max(...measured.map((m) => m.travelEndScroll));
                setMaxTravelScroll(maxEnd);
            }
        };

        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    useEffect(() => {
        const onScroll = () => {
            setScrollY(window.scrollY);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!pairs || scrollY <= 6 || scrollY >= maxTravelScroll + 120) {
        return null;
    }

    // Fade in right as user begins scrolling
    const enterOpacity = Math.min(Math.max((scrollY - 6) / 28, 0), 1);

    return (
        <div
            className="fixed inset-0 z-30 pointer-events-none hidden md:block"
            aria-hidden="true"
        >
            {PILL_TARGETS.map((pill, idx) => {
                const m = pairs[idx];
                const rawProgress = Math.min(
                    Math.max((scrollY - 12) / m.travelEndScroll, 0),
                    1
                );
                if (rawProgress >= 1) return null;

                const eased = easeInOutCubic(rawProgress);
                const exitOpacity =
                    rawProgress > 0.85 ? 1 - (rawProgress - 0.85) / 0.15 : 1;
                const opacity = enterOpacity * Math.max(exitOpacity, 0);

                const currentEndY = m.endDocY - scrollY;
                const x =
                    m.startX +
                    (m.endX - m.startX) * eased +
                    Math.sin(rawProgress * Math.PI) * pill.arcX;
                const y = m.startY + (currentEndY - m.startY) * eased;
                const rollAngle = rawProgress * 360;
                const scale = 1 - rawProgress * 0.06;

                return (
                    <div
                        key={pill.sourceId}
                        style={{
                            position: "fixed",
                            left: 0,
                            top: 0,
                            transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`,
                            opacity,
                            willChange: "transform, opacity",
                        }}
                        className="inline-flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-blue-200/90 rounded-full py-1.5 pl-2 pr-4 shadow-[0_12px_30px_rgba(7,20,47,0.14)]"
                    >
                        <div
                            style={{ transform: `rotate(${rollAngle}deg)` }}
                            className="w-8 h-8 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center shrink-0"
                        >
                            <PillIcon type={pill.iconType} />
                        </div>
                        <div className="text-left leading-tight whitespace-nowrap">
                            <span className="font-bold text-[#07142F] text-[12.5px] font-outfit">
                                {pill.labelLine1} {pill.labelLine2}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
