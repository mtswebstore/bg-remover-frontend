import { motion } from 'framer-motion';
import { Sparkles, Maximize2, Layers, Code2, Zap, ShieldCheck, Github, Coins } from 'lucide-react';

/**
 * SECTION 6 — Features (rule #13).
 *
 * Deliberately an unordered grid, not a numbered list — unlike How It Works,
 * these capabilities don't happen in sequence, so numbering them would
 * encode false information about order.
 *
 * Only claims features the actual implementation supports (backend uses
 * rembg, returns PNG, has no auth wall, is open source, etc.) — nothing
 * invented.
 */

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI background removal',
    description: 'Powered by rembg to automatically separate your subject from its background.',
  },
  {
    icon: Maximize2,
    title: 'High-resolution processing',
    description: 'Handles high-resolution images, preserving original detail rather than upscaling artificially.',
  },
  {
    icon: Layers,
    title: 'Transparent PNG output',
    description: 'Get back a clean PNG with a true alpha channel, ready to drop into any design.',
  },
  {
    icon: Github,
    title: 'Open source',
    description: 'The full project is open source, so you can inspect, self-host, or contribute to it.',
  },
  {
    icon: Coins,
    title: 'Free to use',
    description: 'No account, no subscription, and no paywall on the core background-removal tool.',
  },
  {
    icon: Zap,
    title: 'Fast processing',
    description: 'Images are processed and returned directly in your browser session — no queue to wait in.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy-conscious',
    description: 'Images are processed and returned without being kept longer than the request requires.',
  },
  {
    icon: Code2,
    title: 'Developer-friendly',
    description: 'A clean REST API means the background remover is easy to script or integrate elsewhere.',
  },
] as const;

export default function Features() {
  return (
    <section id="features" className="section-shell">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow mb-4">Features</p>
        <h2 className="text-display-lg text-balance">Everything the tool actually does.</h2>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="glass flex flex-col gap-4 rounded-xl2 p-6 transition-colors duration-300 hover:border-brand-sky/30"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky">
              <feature.icon size={18} />
            </div>
            <div>
              <h3 className="font-display text-base text-ink">{feature.title}</h3>
              <p className="mt-1.5 text-sm text-ink-dim">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}