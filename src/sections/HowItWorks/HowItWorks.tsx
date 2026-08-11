import { motion } from 'framer-motion';
import { UploadCloud, Cpu, Scissors, DownloadCloud } from 'lucide-react';

/**
 * SECTION 3 — How It Works (rule #10).
 *
 * This content genuinely is a sequence (upload happens before processing,
 * which happens before download), so numbered steps are appropriate here
 * per the frontend-design skill's guidance — unlike, say, the feature grid,
 * which is NOT a sequence and is treated as an unordered grid instead.
 */

const STEPS = [
  {
    number: '01',
    icon: UploadCloud,
    title: 'Upload',
    description: 'Drop in any PNG, JPEG, or WebP image — drag and drop or pick a file directly.',
  },
  {
    number: '02',
    icon: Cpu,
    title: 'AI processing',
    description: 'rembg analyzes the image and separates the subject from its background.',
  },
  {
    number: '03',
    icon: Scissors,
    title: 'Background removed',
    description: 'The background is cut away, leaving a clean transparent PNG behind.',
  },
  {
    number: '04',
    icon: DownloadCloud,
    title: 'Download',
    description: 'Preview the result, compare it against the original, and download it in full quality.',
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow mb-4">How it works</p>
        <h2 className="text-display-lg text-balance">Four steps. No complexity.</h2>
      </div>

      <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Connecting line to reinforce the sequence, hidden on mobile stack */}
        <div className="pointer-events-none absolute inset-x-0 top-14 hidden h-px bg-line lg:block" aria-hidden="true" />

        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative flex flex-col gap-4 rounded-xl2 p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-brand-sky">{step.number}</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky">
                <step.icon size={18} />
              </div>
            </div>
            <div>
              <h3 className="font-display text-base text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm text-ink-dim">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
