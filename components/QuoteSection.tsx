"use client";
import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useReducedMotion,
    MotionValue,
} from "framer-motion";

const LINE_1_WORDS = "A good idea needs someone to build it.".split(" ");
const LINE_2_WORDS = "and someone to help people find it.".split(" ");
const TOTAL_WORDS = LINE_1_WORDS.length + LINE_2_WORDS.length;

function ScrollRevealWord({
    word,
    index,
    total,
    progress,
    colorClass,
    reducedMotion,
}: {
    word: string;
    index: number;
    total: number;
    progress: MotionValue<number>;
    colorClass: string;
    reducedMotion: boolean;
}) {
    // Spread word reveals across scroll progress [0.16 .. 0.56] while pinned
    const start = 0.16 + (index / total) * 0.36;
    const end = Math.min(start + 0.08, 0.62);

    const opacity = useTransform(progress, [start, end], [0.12, 1]);
    const y = useTransform(progress, [start, end], [14, 0]);

    if (reducedMotion) {
        return (
            <span className={`inline-block mr-[0.26em] ${colorClass}`}>
                {word}
            </span>
        );
    }

    return (
        <motion.span
            style={{ opacity, y, willChange: "transform, opacity" }}
            className={`inline-block mr-[0.26em] ${colorClass}`}
        >
            {word}
        </motion.span>
    );
}

export default function QuoteSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = Boolean(useReducedMotion());

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 26,
        mass: 0.35,
    });

    // Subtle whole-block exit fade after all words are revealed
    const blockOpacity = useTransform(smoothProgress, [0, 0.12, 0.78, 1], [0.25, 1, 1, 0.15]);

    return (
        <section
            id="quote"
            ref={sectionRef}
            className="relative h-[155vh] bg-transparent overflow-x-clip"
        >
            {/* Sticky Viewport Stage: Pins directly on the clean white canvas */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center">
                <motion.div
                    style={
                        prefersReducedMotion
                            ? undefined
                            : { opacity: blockOpacity, willChange: "opacity" }
                    }
                    className="w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10"
                >
                    {/* Signature Minimal Eyebrow (No Card) */}
                    <div className="inline-flex items-center gap-3 mb-6 sm:mb-8">
                        <span
                            className="w-2.5 h-2.5 rounded-full bg-[#075BFA] shadow-[0_0_0_4px_rgba(7,91,250,0.14)]"
                            aria-hidden="true"
                        />
                        <span className="h-px w-8 bg-[#075BFA]/40" aria-hidden="true" />
                        <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#075BFA]">
                            NISSCHAY NOTE · 01 · PHILOSOPHY
                        </span>
                    </div>

                    {/* Word-by-Word Editorial Statement Directly on Screen */}
                    <div className="border-l-[3px] border-[#075BFA] pl-5 sm:pl-7">
                        <h2 className="text-3xl sm:text-5xl lg:text-[58px] font-bold font-sans tracking-[-0.035em] leading-[1.12] mb-2">
                            {LINE_1_WORDS.map((word, i) => (
                                <ScrollRevealWord
                                    key={`l1-${i}`}
                                    word={word}
                                    index={i}
                                    total={TOTAL_WORDS}
                                    progress={smoothProgress}
                                    colorClass="text-[#07142F]"
                                    reducedMotion={prefersReducedMotion}
                                />
                            ))}
                        </h2>
                        <p className="text-3xl sm:text-5xl lg:text-[58px] font-bold font-sans tracking-[-0.035em] leading-[1.12]">
                            {LINE_2_WORDS.map((word, i) => (
                                <ScrollRevealWord
                                    key={`l2-${i}`}
                                    word={word}
                                    index={LINE_1_WORDS.length + i}
                                    total={TOTAL_WORDS}
                                    progress={smoothProgress}
                                    colorClass="text-[#0047E8]"
                                    reducedMotion={prefersReducedMotion}
                                />
                            ))}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
