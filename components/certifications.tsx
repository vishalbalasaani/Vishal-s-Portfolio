"use client";

import AnimatedWrapper from "./animated-wrapper";
import { Award, ArrowUpRight } from "lucide-react";

const certifications = [
  {
    title: "Deloitte Forage Certificate",
    issuer: "Deloitte via Forage",
    description:
      "Technology consulting and analytics simulation covering software architecture and client problem-solving.",
    link: "/Deloitte_Certification.pdf",
  },
  {
    title: "Scientific Computing with Python",
    issuer: "freeCodeCamp",
    description:
      "300-hour developer certification focused on Python algorithms, data structures, and computational projects.",
    link: "https://freecodecamp.org/certification/fcc960a3290-b734-459b-9e9a-6e70e432ef3d/scientific-computing-with-python-v7",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-8 md:py-11 bg-background"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column */}
          <AnimatedWrapper className="lg:col-span-5">
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2.5">
              Certifications
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground leading-tight tracking-tight">
              Credentials
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-sm">
              Verified training in software engineering, analytics, and Python.
            </p>
          </AnimatedWrapper>

          {/* Right Column — Clean Cardless Credential Rows */}
          <AnimatedWrapper delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-border/70 border-y border-border/70">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-5 sm:py-6 flex items-start justify-between gap-4 transition-colors duration-200"
                >
                  <div className="flex items-start gap-4 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-xl shrink-0 bg-white/5 flex items-center justify-center text-muted group-hover:bg-[#39393A] group-hover:text-white transition-colors mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                        {cert.issuer}
                      </p>
                      <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-semibold text-foreground group-hover:text-white transition-colors mt-0.5">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed mt-1.5">
                        {cert.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-muted group-hover:text-white transition-colors shrink-0 pt-1">
                    <span className="hidden sm:inline">View</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
