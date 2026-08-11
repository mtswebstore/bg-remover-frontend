import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring, MotionValue } from 'framer-motion';

/**
 * Tracks overall page scroll progress as a smoothed 0–1 MotionValue.
 *
 * This powers the signature scissors-on-a-cutline animation (rule #6):
 * the scissors' vertical position and rotation are driven directly off
 * this value rather than per-frame scroll listeners in each component,
 * keeping the animation on a single, cheap, shared source of truth.
 */
export function useScrollProgress(): {
  progress: MotionValue<number>;
  raw: number;
} {
  const progressMotionValue = useMotionValue(0);
  const smoothed = useSpring(progressMotionValue, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const [raw, setRaw] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function handleScroll() {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - doc.clientHeight;
        const value = scrollable > 0 ? window.scrollY / scrollable : 0;
        const clamped = Math.min(1, Math.max(0, value));

        progressMotionValue.set(clamped);
        setRaw(clamped);
        ticking.current = false;
      });
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Respect reduced-motion: skip the spring smoothing, jump directly.
    if (prefersReducedMotion) {
      progressMotionValue.jump?.(progressMotionValue.get());
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [progressMotionValue]);

  return { progress: smoothed, raw };
}