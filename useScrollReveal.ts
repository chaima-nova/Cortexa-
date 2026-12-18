import { useEffect } from "react";

/**
 * Scroll motion strategy:
 *  - Browsers that support `animation-timeline: view()` get pure CSS scroll-driven
 *    animations (html.sda — class set by an inline script in index.html before paint).
 *  - Everyone else (html.io) gets an IntersectionObserver that toggles `.is-in`.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("sda") && !root.classList.contains("io")) {
      const supports = typeof CSS !== "undefined" && CSS.supports?.("animation-timeline: view()");
      root.classList.add(supports ? "sda" : "io");
    }
    if (root.classList.contains("sda")) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], .wf-line"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
