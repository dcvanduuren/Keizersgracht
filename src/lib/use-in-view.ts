"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks viewport intersection and prefers-reduced-motion.
 * - `isInView`: live visibility (pause/resume continuous animations off-screen)
 * - `hasEntered`: latches true once scrolled into view (for one-shot card entrances)
 * - `shouldAnimate`: true when visible and reduced motion is not preferred
 */
export function useInView(threshold = 0.18) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(media.matches);
      if (media.matches) setHasEntered(true);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return {
    ref,
    isInView,
    hasEntered,
    reducedMotion,
    shouldAnimate: isInView && !reducedMotion,
  };
}
