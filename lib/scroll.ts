import { animate } from "framer-motion";

let activeScrollStop: (() => void) | null = null;

export function scrollToSection(sectionId: string, offset = 68) {
  if (activeScrollStop) {
    activeScrollStop();
    activeScrollStop = null;
  }

  const targetY =
    sectionId === "home"
      ? 0
      : (() => {
          const el = document.getElementById(sectionId);
          if (!el) return window.scrollY;
          return Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
        })();

  const startY = window.scrollY;
  const distance = Math.abs(targetY - startY);
  const duration = Math.min(0.85, Math.max(0.45, distance / 2400));

  const controls = animate(startY, targetY, {
    duration,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (latest) => {
      window.scrollTo({ top: latest, behavior: "instant" });
    },
    onComplete: cleanup,
  });

  const cancelOnUserScroll = () => {
    controls.stop();
    cleanup();
  };

  function cleanup() {
    window.removeEventListener("wheel", cancelOnUserScroll);
    window.removeEventListener("touchstart", cancelOnUserScroll);
    activeScrollStop = null;
  }

  activeScrollStop = cleanup;
  window.addEventListener("wheel", cancelOnUserScroll, { passive: true, once: true });
  window.addEventListener("touchstart", cancelOnUserScroll, { passive: true, once: true });
}
