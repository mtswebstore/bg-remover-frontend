import { useMemo } from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

/**
 * THE SIGNATURE ELEMENT (rule #6 / design plan "Signature").
 *
 * An SVG scissors icon rides a vertical "cut line" that runs down the
 * page's spine. As the user scrolls:
 *  - The scissors translate from top to bottom, tracking scroll progress.
 *  - They rotate subtly and bob for a organic, tactile "snip" feel.
 *  - The seam line below the scissors glows brighter as it's "cut open".
 *
 * Implementation choice: SVG + Framer Motion transforms (not raw Three.js).
 * This is a flat, iconographic mark — Three.js geometry would add render
 * cost and complexity without visual benefit for a 2D silhouette. SVG gives
 * crisp rendering at any DPR, trivial `prefers-reduced-motion` handling, and
 * negligible layout/paint cost, which matters since it's mounted for the
 * entire scroll length of the page (rule #16/#20 performance requirements).
 *
 * Positioned `fixed`, offset from center per the layout concept, with
 * `pointer-events-none` so it never blocks reading or clicking (rule #6).
 */

interface ScissorsCutterProps {
  progress: MotionValue<number>;
}

export default function ScissorsCutter({ progress }: ScissorsCutterProps) {
  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Vertical travel across the viewport height, tied to scroll progress.
  const top = useTransform(progress, [0, 1], ['6vh', '92vh']);
  // Subtle open/close + tilt as it travels, like an actual cutting motion.
  const rotate = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], [-8, 6, -4, 6, -2]);
  const bladeOpen = useTransform(progress, [0, 0.5, 1], [1, 0.4, 1]);
  const seamOpacity = useTransform(progress, [0, 1], [0.15, 0.65]);
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.2, 0.55, 0.35]);

  if (prefersReducedMotion) {
    // Static, decorative placement only — no scroll-linked motion.
    return (
      <div className="pointer-events-none fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden text-ink lg:block" aria-hidden="true">
        <ScissorsGlyph openAmount={0.6} />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-y-0 left-6 z-30 hidden lg:block" aria-hidden="true">
      {/* The cut line / seam the scissors travel along */}
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand-sky/20 to-transparent" />
      <motion.div
        className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-brand-sky"
        style={{ height: useTransform(progress, [0, 1], ['0%', '100%']), opacity: seamOpacity }}
      />

      <motion.div
        className="absolute left-1/2 -translate-x-1/2 text-ink"
        style={{ top, rotate }}
      >
        <motion.div style={{ opacity: glowOpacity }} className="absolute inset-0 -z-10 blur-xl">
          <ScissorsGlyph openAmount={0.6} glowOnly />
        </motion.div>
        <ScissorsBlades openAmount={bladeOpen} />
      </motion.div>
    </div>
  );
}

/** Static glyph used for the reduced-motion fallback. */
function ScissorsGlyph({ openAmount, glowOnly = false }: { openAmount: number; glowOnly?: boolean }) {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ScissorsPaths openAmount={openAmount} glowOnly={glowOnly} />
    </svg>
  );
}

/** Animated version whose blade angle responds to a MotionValue. */
function ScissorsBlades({ openAmount }: { openAmount: MotionValue<number> }) {
  const topBladeRotate = useTransform(openAmount, (v) => -18 * v);
  const bottomBladeRotate = useTransform(openAmount, (v) => 18 * v);

  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="14" cy="34" r="5.5" stroke="#6FCBFA" strokeWidth="2.5" />
      <circle cx="14" cy="14" r="5.5" stroke="#6FCBFA" strokeWidth="2.5" />
      <motion.line
        x1="17.5" y1="30.5" x2="40" y2="10"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        style={{ rotate: topBladeRotate, transformOrigin: '17.5px 30.5px' }}
      />
      <motion.line
        x1="17.5" y1="17.5" x2="40" y2="38"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
        style={{ rotate: bottomBladeRotate, transformOrigin: '17.5px 17.5px' }}
      />
    </svg>
  );
}

function ScissorsPaths({ openAmount, glowOnly }: { openAmount: number; glowOnly: boolean }) {
  const stroke = glowOnly ? '#6FCBFA' : 'currentColor';
  return (
    <>
      <circle cx="14" cy="34" r="5.5" stroke="#6FCBFA" strokeWidth="2.5" />
      <circle cx="14" cy="14" r="5.5" stroke="#6FCBFA" strokeWidth="2.5" />
      <line x1="17.5" y1="30.5" x2={40} y2={10 + openAmount * 6} stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="17.5" y1="17.5" x2={40} y2={38 - openAmount * 6} stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}