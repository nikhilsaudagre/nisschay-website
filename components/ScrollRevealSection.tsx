"use client";

import React, { useRef, useState, useEffect } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useReducedMotion,
} from "framer-motion";

interface ScrollRevealSectionProps {
    children: React.ReactNode;
    /** Direction the section/cards slide in from */
    direction?: "left" | "right" | "up";
    /** Use opacityOnly for sections containing position:sticky elements so CSS transform never breaks sticky */
    opacityOnly?: boolean;
}

export default function ScrollRevealSection({
    children,
    direction = "left",
    opacityOnly = false,
}: ScrollRevealSectionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const rawReducedMotion = useReducedMotion();
    const [hasMounted, setHasMounted] = useState(false);
    useEffect(() => {
        setHasMounted(true);
    }, []);
    const prefersReducedMotion = hasMounted && Boolean(rawReducedMotion);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.35,
    });

    // Fade in as section enters from bottom (0 -> 0.22), stay crisp (0.22 -> 0.80), fade out as it exits top (0.80 -> 1.0)
    const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.08, 1, 1, 0.08]);

    // Slide in from side on entry, hold centered, drift out softly on exit
    const xStart = direction === "left" ? -72 : direction === "right" ? 72 : 0;
    const xEnd = direction === "left" ? 36 : direction === "right" ? -36 : 0;
    const x = useTransform(smoothProgress, [0, 0.22, 0.8, 1], [xStart, 0, 0, xEnd]);

    const y = useTransform(
        smoothProgress,
        [0, 0.22, 0.8, 1],
        direction === "up" ? [56, 0, 0, -28] : [24, 0, 0, -16]
    );

    const scale = useTransform(smoothProgress, [0, 0.22, 0.8, 1], [0.96, 1, 1, 0.97]);

    return (
        <div ref={ref} className="relative">
            <motion.div
                style={
                    prefersReducedMotion
                        ? { opacity: 1, transform: "none" }
                        : opacityOnly
                          ? { opacity }
                          : { opacity, x, y, scale, willChange: "transform, opacity" }
                }
            >
                {children}
            </motion.div>
        </div>
    );
}
