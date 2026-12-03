"use client";

import AnimatedWrapper from "./animated-wrapper";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "./contact-icons";

const contactMethods = [
  {
    label: "Email",
    href: "mailto:vishalbalasani2003@gmail.com",
    external: false,
    icon: <Mail className="w-4 h-4" />,
  },
  {
    label: "Phone",
    href: "tel:+918520936604",
    external: false,
    icon: <Phone className="w-4 h-4" />,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918520936604?text=Hi%20Vishal%2C%20I%27d%20like%20to%20discuss%20a%20project.",
    external: true,
    icon: <WhatsAppIcon size={16} />,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-8 md:py-11 bg-background">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column */}
          <AnimatedWrapper className="lg:col-span-5">
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-muted mb-3">
              Contact
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-[1.15] tracking-tight">
              Let&apos;s Work Together.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed max-w-sm">
              Have an automation, AI agent, or website in mind? Reach out directly.
            </p>
          </AnimatedWrapper>

          {/* Right Column */}
          <AnimatedWrapper delay={0.1} className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {contactMethods.map((method) => (
                <a
                  key={method.label}
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  className="group py-4 flex items-center justify-between gap-4 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-muted group-hover:bg-[#39393A] group-hover:text-white transition-colors duration-200">
                      {method.icon}
                    </div>
                    <p className="text-base sm:text-lg font-medium text-foreground group-hover:text-white transition-colors">
                      {method.label}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
