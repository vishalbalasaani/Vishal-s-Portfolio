"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import LazyVideo from "./lazy-video";
import { scrollToSection } from "@/lib/scroll";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  const bgY = useTransform(smoothProgress, [0, 1], [0, 56]);
  const contentY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.72, 1], [1, 0.48, 0.1]);
  const contentScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[82svh] sm:min-h-[86svh] lg:min-h-[min(90vh,760px)] flex items-center overflow-hidden bg-background pt-20 pb-8 md:pt-22 md:pb-10"
    >
      {/* ===== 4K STUDIO PORTRAIT BACKGROUND VIDEO (NO BLUR, SEAMLESS DARK BLEND) ===== */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 pointer-events-none select-none flex items-center justify-center bg-background"
      >
        <div className="relative w-full h-full md:w-auto md:h-full md:max-w-full md:aspect-video">
          <LazyVideo
            src="/hero-studio.mp4?v=2"
            priority
            className="w-full h-full object-cover object-[86%_center] md:object-center mix-blend-lighten"
          />

          {/* Desktop soft edge fades — eliminates any remaining ambient edge into #0A0A0A */}
          <div className="hidden md:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#0A0A0A] to-transparent" />
          <div className="hidden md:block absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-[#0A0A0A] to-transparent" />
          <div className="hidden md:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
        </div>

        {/* Left-to-right readability scrim (keeps portrait & spotlight sharp) */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.44) 44%, rgba(10,10,10,0.04) 76%, rgba(10,10,10,0.12) 100%)",
          }}
        />

        {/* Mobile scrim — keeps text crisp while portrait video stays visible behind it */}
        <div
          className="md:hidden absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.46) 50%, rgba(10,10,10,0.88) 100%)",
          }}
        />

        {/* Top & bottom edge blends cleanly into #0A0A0A page background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.45) 0%, transparent 16%, transparent 84%, #0A0A0A 100%)",
          }}
        />
      </motion.div>

      {/* ===== CONTENT ===== */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8 w-full"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Role label */}
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#8E8E93] mb-4 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-[#5C5C60]" />
            <span>AI Automation &amp; Web Development</span>
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold text-foreground leading-[1.2] tracking-normal"
          >
            I Build{" "}
            <span className="text-[#85858A]">AI Automations</span> &amp;{" "}
            <span className="text-[#85858A]">Websites</span> That Save Business
            Time.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-5 text-muted text-base md:text-lg leading-[1.7] max-w-xl"
          >
            Custom n8n workflows, smart AI agents, and fast modern websites
            designed to cut manual work and help your business grow.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row gap-3.5"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#39393A] rounded-xl hover:bg-[#4A4A4B] border border-white/10 transition-colors duration-200"
            >
              Get in Touch
              <ArrowRight size={16} />
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-foreground bg-white/[0.06] border border-border rounded-xl hover:border-white/25 hover:bg-white/[0.1] transition-colors duration-200"
            >
              View Projects
              <ChevronRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
