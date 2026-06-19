import { useState, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';

// Layout
import LoadingScreen from './components/layout/LoadingScreen';
import Navigation from './components/layout/Navigation';
import { CursorTrail } from './components/shared';

// Sections
import HeroSection from './components/sections/Hero/HeroSection';
import MissionControl from './components/sections/About/MissionControl';
import FuturisticTimeline from './components/sections/Timeline/FuturisticTimeline';
import ImpactDashboard from './components/sections/Impact/ImpactDashboard';
import ProjectsSection from './components/sections/Projects/ProjectsSection';
import ProductionSection from './components/sections/Production/ProductionSection';
import DigitalLibrary from './components/sections/Publications/DigitalLibrary';
import InnovationVault from './components/sections/Patents/InnovationVault';
import MissionLogs from './components/sections/Experience/MissionLogs';
import SolarSystem from './components/sections/Skills/SolarSystem';
import TrophyRoom from './components/sections/Awards/TrophyRoom';
import BuildTheFuture from './components/sections/Contact/BuildTheFuture';

// Easter Eggs
import EasterEggs from './components/easter-eggs/EasterEggs';

// Footer
function Footer() {
  return (
    <footer className="relative py-12 px-6 bg-deep-black border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="font-display font-bold text-white mb-1">
            <span className="gradient-text">Tamanna</span> Shah
          </div>
          <div className="font-mono text-xs text-white/30">Researcher · Builder · Founder-Minded Engineer · Innovator</div>
        </div>

        <div className="font-mono text-xs text-white/20 text-center">
          Built in{' '}
          <span className="text-neon-purple">The Lab</span>
          {' '}· Vite + React + Three.js · {new Date().getFullYear()}
        </div>

        <div className="flex items-center gap-4">
          {['#about', '#projects', '#production', '#contact'].map(href => (
            <button
              key={href}
              onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}
              className="font-mono text-xs text-white/30 hover:text-white/70 transition-colors capitalize"
            >
              {href.replace('#', '')}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {/* Custom cursor */}
      <CursorTrail />

      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Main site */}
      {loaded && (
        <>
          <Navigation />

          <main>
            {/* 1. Hero */}
            <HeroSection />

            {/* 2. About */}
            <MissionControl />

            {/* 3. Timeline */}
            <FuturisticTimeline />

            {/* 4. Impact Dashboard */}
            <ImpactDashboard />

            {/* 5. Research Projects */}
            <ProjectsSection />

            {/* 6. Production Deployments */}
            <ProductionSection />

            {/* 7. Publications */}
            <DigitalLibrary />

            {/* 8. Patents */}
            <InnovationVault />

            {/* 9. Experience */}
            <MissionLogs />

            {/* 10. Skills */}
            <SolarSystem />

            {/* 11. Awards */}
            <TrophyRoom />

            {/* 12. Contact */}
            <BuildTheFuture />
          </main>

          <Footer />

          {/* Easter Eggs: TARA chatbot + Konami Code */}
          <EasterEggs />
        </>
      )}
    </>
  );
}
