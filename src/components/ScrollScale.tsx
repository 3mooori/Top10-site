"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Rises and grows slightly as it scrolls into view. One rAF per frame, transform and opacity only.
export default function ScrollScale({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - el.getBoundingClientRect().top) / (vh * 0.8)));
      el.style.transform = `translateY(${(1 - p) * 48}px) scale(${0.92 + 0.08 * p})`;
      el.style.opacity = String(0.4 + 0.6 * p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="will-change-transform">{children}</div>;
}