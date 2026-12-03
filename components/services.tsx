"use client";

import Image from "next/image";
import AnimatedWrapper from "./animated-wrapper";

const services = [
  {
    index: "01",
    title: "AI & Workflow Automations",
    description:
      "Connecting CRMs, spreadsheets, email, and messaging tools with n8n so repetitive updates and lead follow-ups run automatically.",
  },
  {
    index: "02",
    title: "Custom AI Agents",
    description:
      "Purpose-built assistants for lead qualification, document screening, and internal operations using reliable LLM pipelines.",
  },
  {
    index: "03",
    title: "Web Development",
    description:
      "Fast, responsive websites and web apps built with Next.js, React, and TypeScript—focused on clean UI and clear user journeys.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-8 md:py-11 bg-background"
    >
      {/* ===== 4K REDUCED-OPACITY WAVE BACKGROUND (NO BLUR) ===== */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <Image
          src="/services-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={85}
          aria-hidden="true"
          className="object-cover object-center mix-blend-lighten opacity-45"
        />

        {/* Subtle left readability scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.52) 55%, rgba(10,10,10,0.28) 100%)",
          }}
        />

        {/* Smooth top & bottom edge fades into #0A0A0A */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0A0A0A 0%, transparent 18%, transparent 82%, #0A0A0A 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column */}
          <AnimatedWrapper className="lg:col-span-5">
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2.5">
              Services
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground leading-tight tracking-tight">
              What I Build
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-sm">
              Practical workflows, AI tools, and modern web interfaces built to
              simplify day-to-day operations.
            </p>
          </AnimatedWrapper>

          {/* Right Column — Clean Borderless Rows */}
          <AnimatedWrapper delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-border/70 border-y border-border/70">
              {services.map((service) => (
                <div
                  key={service.index}
                  className="group py-5 sm:py-6 flex items-start gap-4 sm:gap-6"
                >
                  <span className="text-xs font-medium tracking-widest text-muted/70 pt-1 shrink-0 w-6">
                    {service.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-semibold text-foreground group-hover:text-white transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mt-1.5">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
