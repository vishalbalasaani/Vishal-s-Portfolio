"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import LazyVideo from "./lazy-video";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  desktopImages: string[];
  mobileImages: string[];
  demo: string;
};

const projects: Project[] = [
  {
    id: "01",
    title: "MYSA CAFÉ",
    category: "Hospitality",
    description:
      "Specialty coffee brand website with menu discovery and responsive ordering.",
    desktopImages: ["/projects/mysa-desktop.png"],
    mobileImages: ["/projects/mysa-mobile.png"],
    demo: "https://mysa-cafe.vercel.app/",
  },
  {
    id: "02",
    title: "Crescent Developments",
    category: "Luxury Real Estate",
    description:
      "Residential community platform built for property tours and client inquiries.",
    desktopImages: ["/projects/realestate-desktop.png"],
    mobileImages: ["/projects/realestate-mobile.png"],
    demo: "https://real-estate-psi-amber.vercel.app/",
  },
  {
    id: "03",
    title: "Nutri Kitchen",
    category: "Food & Nutrition",
    description:
      "Handcrafted oat bowl kitchen with daily fresh menu and meal subscriptions.",
    desktopImages: [
      "/projects/nutri-desktop.png",
      "/projects/nutri-menu-desktop.png",
    ],
    mobileImages: [
      "/projects/nutri-mobile.png",
      "/projects/nutri-menu-mobile.png",
    ],
    demo: "https://nutri-kitchen.vercel.app/",
  },
];

const AUTO_ADVANCE_MS = 3000;
const SCREEN_SLIDE_MS = 2000;
const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 210,
  damping: 26,
  mass: 0.95,
};

function DeviceStageTile({
  project,
  isCenter,
  didDragRef,
}: {
  project: Project;
  isCenter: boolean;
  didDragRef: React.RefObject<boolean>;
}) {
  const [screenSlide, setScreenSlide] = useState(0);
  const slideCount = project.desktopImages.length;

  useEffect(() => {
    if (slideCount <= 1) return;
    const timer = setInterval(() => {
      setScreenSlide((prev) => (prev + 1) % slideCount);
    }, SCREEN_SLIDE_MS);
    return () => clearInterval(timer);
  }, [slideCount]);

  const activeDesktopSlide = screenSlide % project.desktopImages.length;
  const activeMobileSlide = screenSlide % project.mobileImages.length;

  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label={`View ${project.title} live website`}
      onClick={(e) => {
        if (didDragRef.current) {
          e.preventDefault();
        }
      }}
      className="group/tile block h-full w-full cursor-pointer select-none focus:outline-none"
    >
      <div className="relative h-full w-full rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#17171A] to-[#111114] border border-white/[0.08] px-4 py-5 sm:px-6 sm:py-6 md:px-7 md:py-7 shadow-[0_26px_70px_rgba(0,0,0,0.85)] overflow-hidden transition-colors duration-200 group-hover/tile:border-white/20">
        {/* Top hairline highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        {/* Small Bare Arrow Icon inside Carousel Card (no fill) */}
        <span
          aria-hidden="true"
          className={`absolute top-3 right-3 sm:top-4 sm:right-4 z-30 transition-colors duration-200 ${
            isCenter
              ? "text-[#A1A1AA] group-hover/tile:text-white"
              : "text-[#A1A1AA]/70 group-hover/tile:text-white"
          }`}
        >
          <ArrowUpRight className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-200 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5" />
        </span>

      {/* Compact Laptop + Overlapping Mobile Phone Composition */}
      <div className="relative mx-auto w-full max-w-[350px] pb-3 sm:pb-4 pr-3 sm:pr-5">
        {/* Ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-0 h-4 rounded-full bg-black/90 blur-md"
        />

        {/* Aluminum Laptop */}
        <div className="relative">
          <div className="rounded-t-[9px] sm:rounded-t-[11px] bg-gradient-to-b from-[#3A3A3F] via-[#222226] to-[#161619] p-[1.5px] sm:p-[2px]">
            <div className="relative rounded-t-[7px] sm:rounded-t-[9px] bg-[#08080A] pt-1.5 px-1.5 pb-1">
              <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 w-8 sm:w-10 h-[4px] sm:h-[6px] bg-[#08080A] rounded-b-[4px] flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-[#27272A]" />
              </div>

              <div className="relative aspect-[16/10] w-full rounded-[4px] sm:rounded-[5px] overflow-hidden ring-1 ring-white/10 bg-[#0A0A0A]">
                {project.desktopImages.map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`${project.title} desktop view ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 76vw, 360px"
                    quality={95}
                    draggable={false}
                    priority={isCenter && idx === 0}
                    className={`object-cover object-top transition-opacity duration-700 ease-in-out ${
                      idx === activeDesktopSlide ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.04]" />
              </div>
            </div>
          </div>

          {/* Unibody Base */}
          <div className="relative w-[104%] -ml-[2%]">
            <div className="h-[1px] w-full bg-gradient-to-r from-[#3F3F46] via-[#D4D4D8]/55 to-[#3F3F46]" />
            <div className="h-1.5 sm:h-2 rounded-b-md bg-gradient-to-b from-[#343438] via-[#1E1E22] to-[#111114] shadow-[0_8px_20px_rgba(0,0,0,0.9)] flex justify-center">
              <div className="w-8 sm:w-12 h-0.5 rounded-b bg-[#0A0A0C]" />
            </div>
          </div>
        </div>

        {/* Overlapping Mobile Phone */}
        <div className="absolute right-0 bottom-0 w-[54px] sm:w-[70px] md:w-[78px] aspect-[9/19.2] z-20">
          <div className="w-full h-full rounded-[11px] sm:rounded-[14px] bg-gradient-to-br from-[#71717A] via-[#3F3F46] to-[#18181B] p-[1.5px] shadow-[-6px_12px_28px_rgba(0,0,0,0.95)] ring-1 ring-white/15">
            <div className="relative w-full h-full rounded-[9.5px] sm:rounded-[12px] bg-[#08080A] p-[1.5px] overflow-hidden">
              <div className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 z-20 w-4 sm:w-5 h-[3.5px] sm:h-[4px] rounded-full bg-black ring-1 ring-white/10" />
              <div className="relative w-full h-full rounded-[8px] sm:rounded-[10px] overflow-hidden bg-[#0A0A0A]">
                {project.mobileImages.map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`${project.title} mobile view ${idx + 1}`}
                    fill
                    sizes="90px"
                    quality={95}
                    draggable={false}
                    priority={isCenter && idx === 0}
                    className={`object-cover object-top transition-opacity duration-700 ease-in-out ${
                      idx === activeMobileSlide ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </a>
  );
}

export default function Projects() {
  const [cursor, setCursor] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const didDragRef = useRef(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = projects.length;
  const activeIndex = ((cursor % total) + total) % total;
  const activeProject = projects[activeIndex];
  const hasMultiple = total > 1;

  const paginate = useCallback(
    (dir: number) => {
      if (!hasMultiple) return;
      setDirection(dir >= 0 ? 1 : -1);
      setCursor((prev) => prev + dir);
    },
    [hasMultiple]
  );

  useEffect(() => {
    if (!hasMultiple || isPaused) return;
    const timer = setInterval(() => {
      paginate(1);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [hasMultiple, isPaused, paginate, cursor]);

  const formatNum = (n: number) => String(n).padStart(2, "0");
  const visibleOffsets = hasMultiple ? [-1, 0, 1] : [0];

  const getProjectForSlot = (slot: number) => {
    const idx = ((slot % total) + total) % total;
    return projects[idx];
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-8 md:py-11 bg-background"
    >
      {/* ===== 4K DARK GEOMETRIC GRID VIDEO BACKGROUND (NO BLUR) ===== */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <LazyVideo
          src="/projects-bg.mp4"
          className="w-full h-full object-cover object-center mix-blend-lighten opacity-50"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(10,10,10,0.18) 0%, rgba(10,10,10,0.88) 100%)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0A0A0A 0%, transparent 16%, transparent 84%, #0A0A0A 100%)",
          }}
        />
      </div>

      <div
        className="relative z-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl px-6 text-center mb-5 md:mb-7"
        >
          <span className="inline-block text-xs font-medium tracking-[0.22em] uppercase text-[#8E8E93] mb-1.5">
            Projects
          </span>
          <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-[38px] font-semibold text-foreground leading-tight tracking-tight">
            Featured Work
          </h2>
        </motion.div>

        {/* Curved Concave 3-Panel Perspective Carousel */}
        <div
          className="relative mx-auto max-w-[1260px] overflow-hidden px-4 sm:px-6"
          style={{ perspective: "920px" }}
        >
          {/* Left & Right Dark Horizon Vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 md:w-40 z-30 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 md:w-40 z-30 bg-gradient-to-l from-[#0A0A0A] via-[#0A0A0A]/75 to-transparent"
          />

          {/* Cylindrical Concave Top & Bottom Arc Mask (matches reference cinema curve) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 28"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 right-0 w-full h-4 sm:h-6 z-30 hidden sm:block"
          >
            <path d="M0,0 L1200,0 L1200,2 Q600,28 0,2 Z" fill="#0A0A0A" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 28"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-4 sm:h-6 z-30 hidden sm:block"
          >
            <path d="M0,28 L1200,28 L1200,26 Q600,0 0,26 Z" fill="#0A0A0A" />
          </svg>

          {/* Curved Carousel Track */}
          <div
            style={{ touchAction: "pan-y", transformStyle: "preserve-3d" }}
            onPointerDown={(e) => {
              didDragRef.current = false;
              pointerStartRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              if (!pointerStartRef.current) return;
              const dx = e.clientX - pointerStartRef.current.x;
              const dy = e.clientY - pointerStartRef.current.y;
              pointerStartRef.current = null;
              if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                didDragRef.current = true;
                setTimeout(() => {
                  didDragRef.current = false;
                }, 100);
                if (hasMultiple && Math.abs(dx) > 45) {
                  paginate(dx < 0 ? 1 : -1);
                }
              }
            }}
            className="relative h-[250px] sm:h-[310px] md:h-[345px] flex items-center justify-center"
          >
            <AnimatePresence initial={false} custom={direction}>
              {visibleOffsets.map((offset) => {
                const slot = cursor + offset;
                const item = getProjectForSlot(slot);
                const isCenter = offset === 0;

                // Concave cylinder transform: keep z > 0 so cards never drop behind track hit plane
                const targetX =
                  offset === 0 ? "0%" : offset < 0 ? "-103%" : "103%";
                const targetRotateY =
                  offset === 0 ? 0 : offset < 0 ? 22 : -22;
                const targetZ = isCenter ? 4 : 42;
                const targetScale = isCenter ? 0.96 : 0.93;
                const targetOpacity = isCenter ? 1 : 0.42;

                return (
                  <motion.div
                    key={slot}
                    custom={direction}
                    variants={{
                      enter: (dir: number) => ({
                        x: dir >= 0 ? "185%" : "-185%",
                        z: 64,
                        scale: 0.9,
                        opacity: 0,
                        rotateY: dir >= 0 ? -32 : 32,
                      }),
                      exit: (dir: number) => ({
                        x: dir >= 0 ? "-185%" : "185%",
                        z: 64,
                        scale: 0.9,
                        opacity: 0,
                        rotateY: dir >= 0 ? 32 : -32,
                      }),
                    }}
                    initial="enter"
                    animate={{
                      x: targetX,
                      z: targetZ,
                      scale: targetScale,
                      opacity: targetOpacity,
                      rotateY: targetRotateY,
                      zIndex: isCenter ? 20 : 10,
                    }}
                    exit="exit"
                    transition={CAROUSEL_SPRING}
                    className="absolute w-[76vw] max-w-[310px] sm:max-w-[395px] md:max-w-[445px]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <DeviceStageTile
                      project={item}
                      isCenter={isCenter}
                      didDragRef={didDragRef}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Simple Minimal Caption & Symmetric Controls Below Carousel */}
        <div className="mx-auto max-w-2xl px-6 mt-4 md:mt-5">
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            <button
              type="button"
              onClick={() => paginate(-1)}
              disabled={!hasMultiple}
              aria-label="Previous project"
              className="hidden sm:flex w-10 h-10 rounded-full border border-border/80 bg-white/[0.03] items-center justify-center text-muted hover:text-foreground hover:border-[#85858A] hover:bg-white/[0.06] active:scale-95 transition-all disabled:opacity-30 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 min-w-0 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#85858A] mb-1">
                    <span className="tabular-nums">
                      {formatNum(activeIndex + 1)} / {formatNum(total)}
                    </span>
                    <span className="mx-1.5 text-muted/40">·</span>
                    <span>{activeProject.category}</span>
                  </p>

                  <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                    {activeProject.title}
                  </h3>

                  <p className="mt-1.5 mx-auto max-w-md text-xs sm:text-sm text-muted leading-relaxed">
                    {activeProject.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => paginate(1)}
              disabled={!hasMultiple}
              aria-label="Next project"
              className="hidden sm:flex w-10 h-10 rounded-full border border-border/80 bg-white/[0.03] items-center justify-center text-muted hover:text-foreground hover:border-[#85858A] hover:bg-white/[0.06] active:scale-95 transition-all disabled:opacity-30 cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Controls + Minimal Dots */}
          {hasMultiple && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous project"
                className="sm:hidden w-9 h-9 rounded-full border border-border bg-white/[0.04] flex items-center justify-center text-foreground hover:bg-[#39393A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {projects.map((p, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        const diff = idx - activeIndex;
                        if (diff !== 0) paginate(diff);
                      }}
                      aria-label={`Show ${p.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-6 bg-[#85858A]"
                          : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next project"
                className="sm:hidden w-9 h-9 rounded-full border border-border bg-white/[0.04] flex items-center justify-center text-foreground hover:bg-[#39393A] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
