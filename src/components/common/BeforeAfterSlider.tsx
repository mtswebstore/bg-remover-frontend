import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

/**
 * SECTION 9 — Before / After experience.
 * A draggable slider comparing the original image against the
 * background-removed result, with a checkerboard backdrop so the
 * transparent PNG output is genuinely visible (rule #9).
 *
 * Works via pointer events so it's equally usable with mouse, touch,
 * and keyboard (arrow keys move the handle).
 */

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
}

export default function BeforeAfterSlider({ beforeUrl, afterUrl }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50); // percent from left
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, percent)));
  }, []);

  function handlePointerDown(e: React.PointerEvent) {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  }

  function handlePointerUp() {
    draggingRef.current = false;
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 3));
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 3));
  }

  return (
    <div
      ref={containerRef}
      className="checkerboard relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl2 border border-line sm:aspect-video"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* Result (background removed) — full width base layer */}
      <img src={afterUrl} alt="Image with background removed" className="absolute inset-0 h-full w-full object-contain" draggable={false} />

      {/* Original — clipped to the slider position, on top */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <img
          src={beforeUrl}
          alt="Original image"
          className="h-full object-contain"
          style={{ width: containerRef.current?.clientWidth ?? '100%' }}
          draggable={false}
        />
      </div>

      <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-base-panel/80 px-3 py-1 font-mono text-xs text-ink-dim backdrop-blur-glass">
        Original
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-base-panel/80 px-3 py-1 font-mono text-xs text-ink-dim backdrop-blur-glass">
        Removed
      </div>

      {/* Drag handle */}
      <motion.div
        className="absolute top-0 h-full w-0.5 bg-brand-sky"
        style={{ left: `${position}%` }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparison slider position"
          aria-valuenow={Math.round(position)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-brand-sky/50 bg-base-panel text-brand-sky shadow-glow"
        >
          <MoveHorizontal size={18} />
        </div>
      </motion.div>
    </div>
  );
}