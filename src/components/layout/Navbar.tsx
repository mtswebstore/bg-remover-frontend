import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import mtsLogo from '../../assets/hero.png';
import ThemeToggle from '../common/ThemeToggle';

/**
 * Sticky navigation (rule #15).
 *  - Transparent over the hero, condenses into a glass pill once scrolled.
 *  - Smooth anchor navigation to each section.
 *  - Accessible mobile menu (keyboard-operable, focus-visible, aria attrs).
 */

const NAV_LINKS = [
  { label: 'Tool', href: '#tool' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Open source', href: '#open-source' },
  { label: 'About MTS', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  function handleNavClick(href: string) {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-5">
        <motion.div
          initial={false}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={`flex items-center justify-between rounded-full border px-3 py-2 backdrop-blur-glass transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-4 ${
            scrolled ? 'bg-base-panel/70 border-line' : 'bg-transparent border-transparent'
          }`}
        >
          <a href="#top" className="flex items-center gap-2 px-2" aria-label="MTS home">
            <img src={mtsLogo} alt="" className="h-7 w-7 object-contain" />
            <span className="font-display text-base font-semibold tracking-tight text-ink">MTS</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-full px-4 py-2 text-sm text-ink-dim transition-colors duration-200 hover:text-ink hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <button onClick={() => handleNavClick('#tool')} className="btn-primary">
              Remove background
            </button>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
            role="dialog"
            aria-modal="true"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="rounded-xl px-4 py-3 text-left text-sm text-ink-dim hover:bg-white/5 hover:text-ink"
              >
                {link.label}
              </button>
            ))}
            <div className="mt-1 flex items-center justify-between gap-2">
              <button onClick={() => handleNavClick('#tool')} className="btn-primary flex-1">
                Remove background
              </button>
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}