"use client";

import { useEffect, useRef } from "react";

/**
 * A section that fades and rises in as it scrolls up the screen, so its edge never sits
 * half-visible under the hero. It starts hidden; without JavaScript, CSS shows it at once.
 */
export function ScrollFade({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // Invisible until its top passes 85% of the screen height; fully in by 40%.
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.45)));
      el.style.opacity = String(progress);
      el.style.transform = `translateY(${(1 - progress) * 2.5}rem)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={`scroll-fade ${className}`} style={{ opacity: 0, willChange: "opacity, transform" }}>
      {children}
    </section>
  );
}
