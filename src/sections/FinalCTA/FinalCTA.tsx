import { motion } from 'framer-motion';
import { ArrowRight, Scissors } from 'lucide-react';

/**
 * SECTION 7 — Final CTA (rule #14).
 * Closing moment of the page. Reuses the scissors motif (as a static
 * icon here, distinct from the scroll-driven ScissorsCutter) to bookend
 * the visual story, and drives back to the tool section.
 */

export default function FinalCTA() {
  function scrollToTool() {
    document
      .querySelector('#tool')
      ?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return (
    <section className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative flex flex-col items-center overflow-hidden rounded-xl2 px-8 py-20 text-center sm:px-16"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-indigo/20 via-transparent to-transparent"
          aria-hidden="true"
        />

        <motion.div
          initial={{ rotate: -12, scale: 0.9 }}
          whileInView={{ rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky"
        >
          <Scissors size={22} />
        </motion.div>

        <h2 className="relative text-display-lg text-balance">
          Your image. Your creativity.
          <br />
          No background.
        </h2>
        <p className="relative mt-4 max-w-md text-ink-dim">
          Free, open source, and ready whenever you are — no account, no watermark.
        </p>

        <button onClick={scrollToTool} className="btn-primary relative mt-9">
          Remove background
          <ArrowRight size={16} />
        </button>
      </motion.div>
    </section>
  );
}
