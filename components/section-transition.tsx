"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface SectionTransitionProps {
  children: ReactNode;
}

export default function SectionTransition({ children }: SectionTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0.15, y: 24, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Subtle architectural boundary sweep on section reveal */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0.15, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-px z-20 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      {children}
    </motion.div>
  );
}
