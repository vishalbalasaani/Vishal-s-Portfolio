"use client";

import { motion } from "framer-motion";

const LETTERS = ["V", "I", "S", "H", "A", "L"];

interface BrandWordmarkProps {
  size?: "nav" | "footer";
}

export default function BrandWordmark({ size = "nav" }: BrandWordmarkProps) {
  const textClasses =
    size === "nav"
      ? "text-[13px] sm:text-[15px] tracking-[0.18em]"
      : "text-base sm:text-lg tracking-[0.2em]";

  return (
    <span
      className={`relative inline-flex items-center font-[family-name:var(--font-heading)] font-semibold uppercase text-foreground select-none whitespace-nowrap ${textClasses}`}
    >
      <span className="inline-flex items-center" aria-label="VISHAL">
        {LETTERS.map((char, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            animate={{
              y: [0, -2.5, 0],
              opacity: [0.68, 1, 0.68],
            }}
            transition={{
              duration: 0.7,
              delay: idx * 0.085,
              repeat: Infinity,
              repeatDelay: 1.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block will-change-transform"
          >
            {char}
          </motion.span>
        ))}
      </span>

      {/* Subtle continuous metallic underline sweep */}
      <motion.span
        aria-hidden="true"
        animate={{
          scaleX: [0, 1, 0],
          opacity: [0, 0.7, 0],
        }}
        transition={{
          duration: 1.25,
          repeat: Infinity,
          repeatDelay: 1.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: "left" }}
        className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full bg-gradient-to-r from-[#85858A] via-white/80 to-transparent"
      />
    </span>
  );
}
