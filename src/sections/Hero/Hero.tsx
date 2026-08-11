import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import { env } from '../../config/env';

/**
 * HERO (rule #7).
 *
 * Design-plan application: this is the page's thesis. Rather than a
 * generic "big headline + stat" template, the hero pairs a direct
 * headline with an immediate visual proof — a floating before/after
 * card — so the product's value is legible in the first second, before
 * any scrolling or explanation.
 */

const easeCut = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  function scrollToTool() {
    document
      .querySelector('#tool')
      ?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function scrollToAbout() {
    document
      .querySelector('#about')
      ?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCut }}
            className="eyebrow mb-6"
          >
            Free · Open source · Powered by rembg
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: easeCut }}
            className="text-display-xl text-balance"
          >
            Remove backgrounds.
            <br />
            <span className="text-brand-sky">Keep the focus.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: easeCut }}
            className="mt-6 max-w-xl text-lg text-ink-dim text-balance"
          >
            A free, open-source AI background remover from MTS, built on <span className="text-ink">rembg</span>.
            Drop in an image, get a clean transparent PNG back — high-resolution images supported, no account,
            no watermark.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeCut }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button onClick={scrollToTool} className="btn-primary">
              Remove background
              <ArrowRight size={16} />
            </button>
            <button onClick={scrollToAbout} className="btn-secondary">
              Explore MTS
            </button>
            {env.githubRepoUrl && (
              <a
                href={env.githubRepoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-ink"
              >
                <Github size={16} />
                View source
              </a>
            )}
          </motion.div>
        </div>

        {/* Floating before/after proof — the "characteristic thing" of this product's world */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: easeCut }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="glass relative aspect-[4/5] w-full overflow-hidden p-4">
            <div className="checkerboard relative h-full w-full overflow-hidden rounded-xl">
              <div
                className="absolute inset-0 bg-gradient-to-br from-brand-indigo/40 via-brand-sky/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full bg-gradient-to-br from-brand-sky to-brand-indigo opacity-80 blur-[2px] sm:h-52 sm:w-52" />
              </div>
            </div>
            <div className="pointer-events-none absolute left-8 top-8 rounded-full border border-line bg-base-panel/80 px-3 py-1 font-mono text-xs text-ink-dim backdrop-blur-glass">
              Background removed
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-6 -top-6 hidden rounded-2xl border border-line bg-base-panel/80 px-4 py-3 backdrop-blur-glass sm:block"
          >
            <p className="font-mono text-xs text-brand-sky">4K supported</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}