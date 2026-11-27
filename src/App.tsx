/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BestieProvider, TOTAL_EASTER_EGGS, useBestie } from './context/BestieContext';
import { Navbar } from './components/Navbar';
import { TransitionOverlay } from './components/TransitionOverlay';
import { FloatingDoodles } from './components/FloatingDoodles';
import { FloatingLoveEmojis } from './components/FloatingLoveEmojis';
import { UtilityDock } from './components/UtilityDock';
import { Modals } from './components/Modals';
import { CursorSparkle } from './components/CursorSparkle';
import { WelcomePage } from './pages/WelcomePage';
import { BestieVerificationPage } from './pages/BestieVerificationPage';
import { SecretSurprisePage } from './pages/SecretSurprisePage';

function AnimatedRoutes() {
  const location = useLocation();
  const { discoveredEggs, bestieName, navigateWithTransition } = useBestie();

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      <FloatingLoveEmojis />
      <FloatingDoodles />
      <CursorSparkle />
      <TransitionOverlay />
      <Modals />
      <UtilityDock />

      <main className="flex-1 relative z-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/verify" element={<BestieVerificationPage />} />
            <Route path="/secret" element={<SecretSurprisePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <footer className="border-t-2 border-[#1E1B2E]/15 bg-[#FFFBF2] py-5 px-4 sm:px-6 text-xs text-[#1E1B2E]/70 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 pr-0 sm:pr-44">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-bold text-[#1E1B2E]">Happy Birthday, Ayushi 💖</span>
            <span aria-hidden="true">·</span>
            <span>Built for {bestieName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-code tabular-nums">
              Easter Eggs: {discoveredEggs.length}/{TOTAL_EASTER_EGGS}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateWithTransition('/')}
              className="hover:text-[#1E1B2E] underline underline-offset-2 cursor-pointer"
            >
              Start Over
            </button>
            <button
              key="note-btn"
              type="button"
              onClick={() => navigateWithTransition('/secret')}
              className="hover:text-[#1E1B2E] underline underline-offset-2 cursor-pointer"
            >
              A Personalized Note
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BestieProvider>
          <AnimatedRoutes />
        </BestieProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
