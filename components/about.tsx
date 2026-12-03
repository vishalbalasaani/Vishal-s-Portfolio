"use client";

import SectionHeading from "./section-heading";
import AnimatedWrapper from "./animated-wrapper";
import LazyVideo from "./lazy-video";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background py-8 md:py-11"
    >
      {/* ===== 4K LOOPING NETWORK BACKGROUND VIDEO (NO BLUR) ===== */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <LazyVideo
          src="/about-bg.mp4"
          className="w-full h-full object-cover object-center mix-blend-lighten opacity-75"
        />

        {/* Left readability scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,10,0.84) 0%, rgba(10,10,10,0.56) 52%, rgba(10,10,10,0.28) 100%)",
          }}
        />

        {/* Seamless top & bottom edge blends into #0A0A0A */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0A0A0A 0%, transparent 18%, transparent 82%, #0A0A0A 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="About"
          title="Engineering Reliable Systems & Clean Interfaces"
        />

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Content */}
          <AnimatedWrapper delay={0.08} className="md:col-span-6 space-y-4">
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              I bridge product design and software engineering—building fast,
              maintainable web applications alongside automated workflows that
              replace manual busywork.
            </p>
            <p className="text-muted text-sm sm:text-base leading-relaxed">
              From Next.js interfaces to n8n and LLM-driven agent pipelines,
              every system I ship is focused on measurable reliability, clear
              architecture, and effortless user experience.
            </p>
          </AnimatedWrapper>

          {/* Education Card */}
          <AnimatedWrapper delay={0.14} className="md:col-span-6">
            <div className="bg-card/85 rounded-2xl border border-border p-5 sm:p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-muted">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                    Education
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold text-foreground">
                    Technical Background
                  </h3>
                </div>
              </div>

              <div className="pt-4 border-t border-border/70">
                <p className="font-medium text-foreground text-sm">
                  B.Tech in Computer Science &amp; Engineering
                </p>
                <p className="text-muted text-xs sm:text-sm mt-1">
                  Specialization in Artificial Intelligence &amp; Machine Learning
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs text-muted">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} />
                    <span>MLR Institute Of Technology</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    <span>2021 – 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
