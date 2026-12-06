"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface SectionTransitionProps {
  children: ReactNode;
  disableExit?: boolean;
}

const SPRING_CONFIG = { stiffness: 160, damping: 28, mass: 0.4 };

export default function SectionTransition({
  children,
  disableExit = false,
}: SectionTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: enterRaw } = useScroll({
    target: containerRef,
    offset: ["start 0.96", "start 0.66"],
  });

  const { scrollYProgress: exitRaw } = useScroll({
    target: containerRef,
    offset: ["end 0.34", "end start"],
  });

  const enter = useSpring(enterRaw, SPRING_CONFIG);
  const exit = useSpring(exitRaw, SPRING_CONFIG);

  const enterOpacity = useTransform(enter, [0, 1], [0.2, 1]);
  const enterY = useTransform(enter, [0, 1], [44, 0]);
  const enterScale = useTransform(enter, [0, 1], [0.97, 1]);
  const lineScaleX = useTransform(enter, [0, 1], [0.18, 1]);

  const exitOpacity = useTransform(exit, [0, 1], [1, disableExit ? 1 : 0.22]);
  const exitY = useTransform(exit, [0, 1], [0, disableExit ? 0 : -24]);
  const exitScale = useTransform(exit, [0, 1], [1, disableExit ? 1 : 0.97]);

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      <motion.div
        style={{
          opacity: exitOpacity,
          y: exitY,
          scale: exitScale,
          willChange: "transform, opacity",
        }}
      >
        <motion.div
          style={{
            opacity: enterOpacity,
            y: enterY,
            scale: enterScale,
            willChange: "transform, opacity",
          }}
          className="relative"
        >
          {/* Architectural boundary hairline sweeping open as section enters */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScaleX, opacity: enterOpacity }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-px z-20 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
