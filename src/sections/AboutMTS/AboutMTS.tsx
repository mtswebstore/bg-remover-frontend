import { motion } from 'framer-motion';
import { Sparkles, HeartHandshake, Globe2 } from 'lucide-react';

/**
 * SECTION 4 — Why MTS (rule #11).
 *
 * Contains NO invented company history, statistics, customers, awards,
 * or partnerships — per rule #11 and #36. Messaging is scoped strictly
 * to what's actually true of this project: MTS built and freely offers
 * this specific tool.
 */

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: 'AI-powered, freely given',
    description: 'The same rembg-based background removal you’d expect from a paid product, offered at no cost.',
  },
  {
    icon: HeartHandshake,
    title: 'No unnecessary paywall',
    description: 'The core background-removal tool stays free — no account required to use it.',
  },
  {
    icon: Globe2,
    title: 'Built in the open',
    description: 'The project is open source, so anyone can inspect how it works or run their own instance.',
  },
] as const;

export default function AboutMTS() {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-4">About MTS</p>
          <h2 className="text-display-lg text-balance">Why MTS built this.</h2>
          <p className="mt-6 max-w-lg text-ink-dim">
            MTS created this background remover as a free, open-source tool. It exists so anyone — designers,
            developers, or anyone who just needs a clean cutout — can remove an image background without hunting
            for a paid service or fighting with a limited free tier.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {PRINCIPLES.map((principle, i) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass flex items-start gap-4 rounded-xl2 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky">
                <principle.icon size={18} />
              </div>
              <div>
                <h3 className="font-display text-base text-ink">{principle.title}</h3>
                <p className="mt-1 text-sm text-ink-dim">{principle.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}