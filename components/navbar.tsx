"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -45% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href.startsWith("#")) {
      const sectionId = href.substring(1);
      setActiveSection(sectionId);

      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 68;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }, 60);
    }
  };

  return (
    <header className="fixed top-2.5 sm:top-3.5 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-4xl rounded-full transition-all duration-300 backdrop-blur-xl ${
          scrolled || isOpen
            ? "bg-[#111114]/82 border border-white/[0.12] shadow-[0_10px_32px_rgba(0,0,0,0.55)]"
            : "bg-[#121215]/62 border border-white/[0.08] shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
        }`}
      >
        <div className="flex h-11 sm:h-12 items-center justify-between px-3.5 sm:px-4">
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 pl-1 text-foreground hover:text-white transition-colors shrink-0"
            aria-label="Vishal Balasaani home"
          >
            <span className="font-[family-name:var(--font-heading)] text-sm sm:text-[15px] font-semibold tracking-wider">
              VB
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.06]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Compact CTA */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="hidden md:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-medium text-white bg-white/[0.09] hover:bg-[#39393A] border border-white/10 rounded-full transition-colors duration-200 shrink-0"
          >
            Let&apos;s Talk
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-foreground hover:bg-white/[0.08] transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Vertical Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.94 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top center" }}
            className="pointer-events-auto md:hidden mx-auto max-w-4xl mt-2 rounded-2xl bg-[#111114]/92 backdrop-blur-xl border border-white/[0.1] shadow-2xl overflow-hidden"
          >
            <div className="p-3 flex flex-col space-y-1">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: 0.04 + i * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/[0.09] text-foreground"
                        : "text-muted hover:text-foreground hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <motion.a
                href="#contact"
                onClick={(e) => handleLinkClick(e, "#contact")}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: 0.04 + navLinks.length * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full mt-2 flex items-center justify-center py-2.5 text-sm font-medium text-white bg-[#39393A] hover:bg-[#4A4A4B] border border-white/10 rounded-xl transition-colors"
              >
                Let&apos;s Talk
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
