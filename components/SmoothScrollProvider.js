"use client";

import React, { useEffect } from "react";

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    // Respect accessibility: don't force smooth scrolling if reduced motion is requested
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let lenis;
    let rafId;
    let cancelled = false;

    // Loaded on its own so it never holds up the first view of the page
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.2,
        infinite: false,
      });

      // Make lenis accessible globally if needed for scroll-to triggers
      window.lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }).catch(() => {
      // Native scrolling still works without it
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      delete window.lenis;
    };
  }, []);

  return <>{children}</>;
}
