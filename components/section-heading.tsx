"use client";

import AnimatedWrapper from "./animated-wrapper";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-5 md:mb-6 ${
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"
      }`}
    >
      {label && (
        <AnimatedWrapper>
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2.5">
            {label}
          </span>
        </AnimatedWrapper>
      )}
      <AnimatedWrapper delay={0.08}>
        <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground leading-tight tracking-tight">
          {title}
        </h2>
      </AnimatedWrapper>
      {description && (
        <AnimatedWrapper delay={0.14}>
          <p className="mt-3 text-muted text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </AnimatedWrapper>
      )}
    </div>
  );
}
