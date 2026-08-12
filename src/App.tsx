import { lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import ScissorsCutter from './components/common/ScissorsCutter';
import Hero from './sections/Hero/Hero';
import BackgroundRemover from './sections/BackgroundRemover/BackgroundRemover';
import HowItWorks from './sections/HowItWorks/HowItWorks';
import Features from './sections/Features/Features';
import OpenSource from './sections/OpenSource/OpenSource';
import AboutMTS from './sections/AboutMTS/AboutMTS';
import FinalCTA from './sections/FinalCTA/FinalCTA';
import { useScrollProgress } from './hooks/useScrollProgress';

// The Three.js scene is lazy-loaded and split into its own chunk (see
// vite.config.ts manualChunks) so the initial paint isn't blocked by the
// 3D/WebGL bundle — a meaningful win for perceived performance (rule #20).
const Scene = lazy(() => import('./components/three/Scene'));

/**
 * App shell.
 *
 * Layout concept from the design plan: a single shared scroll-progress
 * value drives the signature scissors/cut-line element that runs down the
 * page spine, while each section is a self-contained module rendered in
 * sequence beneath the fixed nav and ambient 3D backdrop.
 */
export default function App() {
  const { progress } = useScrollProgress();

  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      <ScissorsCutter progress={progress} />

      <Navbar />

      <main>
        <Hero />
        <BackgroundRemover />
        <HowItWorks />
        <Features />
        <OpenSource />
        <AboutMTS />
        <FinalCTA />
      </main>

      <footer className="section-shell pt-0">
        <div className="glass flex flex-col items-center justify-between gap-4 rounded-xl2 px-6 py-6 text-sm text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} MTS. Free and open source.</p>
          <p className="font-mono text-xs">Mutual Technology Services (Pvt) Ltd</p>
        </div>
      </footer>
    </>
  );
}