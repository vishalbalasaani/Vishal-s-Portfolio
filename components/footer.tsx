"use client";

import { ArrowUp } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border text-foreground">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-8 md:py-10">
        <div className="grid sm:grid-cols-2 gap-8 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-white/5 border border-border flex items-center justify-center text-foreground">
                <span className="font-[family-name:var(--font-heading)] text-sm font-semibold">
                  VB
                </span>
              </div>
              <span className="font-[family-name:var(--font-heading)] font-semibold text-lg">
                Vishal Balasaani
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Helping businesses automate, scale, and save time through AI
              automations and modern websites.
            </p>
          </div>

          {/* Quick Links */}
          <div className="sm:justify-self-end">
            <h4 className="font-[family-name:var(--font-heading)] font-semibold text-sm mb-3">
              Quick Links
            </h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href.substring(1));
                    }}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/80">
            © {new Date().getFullYear()} Vishal Balasaani. All rights reserved.
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="w-9 h-9 rounded-lg bg-white/5 border border-border flex items-center justify-center hover:bg-[#39393A] text-muted hover:text-white transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
