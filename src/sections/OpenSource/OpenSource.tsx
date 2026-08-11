import { motion } from 'framer-motion';
import { Github, GitBranch, Code } from 'lucide-react';
import { env } from '../../config/env';

/**
 * SECTION 5 — Open Source (rule #12).
 *
 * If a real repository URL is configured (VITE_GITHUB_REPO_URL), it's
 * linked directly. If not, this renders an honest, clearly-labeled
 * placeholder state rather than inventing a GitHub URL — per rule #12
 * and #36 ("do not invent a GitHub repository").
 */

export default function OpenSource() {
  const hasRepo = Boolean(env.githubRepoUrl);

  return (
    <section id="open-source" className="section-shell">
      <div className="glass relative overflow-hidden rounded-xl2 px-8 py-16 sm:px-14">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-indigo/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow mb-4">Open source</p>
            <h2 className="text-display-md text-balance">
              Powerful image tools should be accessible to everyone.
            </h2>
            <p className="mt-4 max-w-lg text-ink-dim">
              MTS built this background remover as a free, open-source project. The code is available to read,
              audit, self-host, and contribute to — no part of the core tool is locked behind a paywall.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {hasRepo ? (
                <a href={env.githubRepoUrl!} target="_blank" rel="noreferrer noopener" className="btn-primary">
                  <Github size={16} />
                  View on GitHub
                </a>
              ) : (
                <div
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-6 py-3 font-mono text-xs text-ink-faint"
                  title="Repository URL not yet configured (VITE_GITHUB_REPO_URL)"
                >
                  <Github size={16} />
                  Repository link coming soon
                </div>
              )}
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-56 w-full flex-col gap-3 rounded-2xl border border-line bg-base-panel/80 p-5 font-mono text-xs text-ink-dim backdrop-blur-glass"
            >
              <div className="flex items-center gap-2 text-ink-faint">
                <GitBranch size={14} />
                <span>main</span>
              </div>
              <div className="flex items-center gap-2">
                <Code size={14} className="text-brand-sky" />
                <span className="text-brand-sky">POST /api/remove-background</span>
              </div>
              <div className="mt-2 h-px w-full bg-line" />
              <p>rembg.remove(input_image)</p>
              <p className="text-ink-faint">-&gt; transparent PNG</p>
              <p className="mt-auto text-ink-faint">License: see repository · contributions welcome</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
