import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw, X } from 'lucide-react';
import { useBestie } from '../context/BestieContext';
import { DEFAULT_BESTIE_NAME } from '../data/bestieContent';
import { soundFx } from '../utils/soundFx';

export function Modals() {
  const {
    activeSurprise,
    openRandomSurprise,
    closeSurprise,
    customizeOpen,
    setCustomizeOpen,
    bestieName,
    setBestieName,
  } = useBestie();

  const [nameInput, setNameInput] = useState(bestieName);

  useEffect(() => {
    setNameInput(bestieName);
  }, [bestieName, customizeOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeSurprise) closeSurprise();
        if (customizeOpen) setCustomizeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSurprise, closeSurprise, customizeOpen, setCustomizeOpen]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playCorrect();
    setBestieName(nameInput);
    setCustomizeOpen(false);
  };

  return (
    <>
      {/* Random Surprise Modal */}
      <AnimatePresence>
        {activeSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSurprise}
            className="fixed inset-0 z-50 bg-[#1E1B2E]/45 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="surprise-modal-title"
              initial={{ scale: 0.88, rotate: -2, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFFBF2] scrap-card rounded-3xl p-6 sm:p-7 relative"
            >
              <button
                type="button"
                aria-label="Close surprise popup"
                onClick={closeSurprise}
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white scrap-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                style={{ backgroundColor: activeSurprise.accent }}
                className="w-16 h-16 rounded-2xl border-2 border-[#1E1B2E] flex items-center justify-center text-3xl mb-4"
              >
                {activeSurprise.emoji}
              </div>

              <p className="text-xs font-semibold text-[#1E1B2E]/65 mb-1">
                Random Surprise Generator · For {bestieName}
              </p>
              <h2
                id="surprise-modal-title"
                className="font-display font-extrabold text-2xl text-[#1E1B2E] mb-3"
              >
                {activeSurprise.title}
              </h2>
              <p className="text-base text-[#1E1B2E]/85 leading-relaxed mb-6">
                {activeSurprise.body}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openRandomSurprise}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#FFF099] text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Draw Another</span>
                </button>
                <button
                  type="button"
                  onClick={closeSurprise}
                  className="py-2.5 px-5 rounded-xl bg-white text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Personalize Bestie Name Modal */}
      <AnimatePresence>
        {customizeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCustomizeOpen(false)}
            className="fixed inset-0 z-50 bg-[#1E1B2E]/45 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="customize-modal-title"
              initial={{ scale: 0.9, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FFFBF2] scrap-card rounded-3xl p-6 sm:p-7 relative"
            >
              <button
                type="button"
                aria-label="Close customize dialog"
                onClick={() => setCustomizeOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white scrap-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h2
                id="customize-modal-title"
                className="font-display font-extrabold text-2xl text-[#1E1B2E] mb-2"
              >
                Personalize This Site
              </h2>
              <p className="text-sm text-[#1E1B2E]/75 mb-5">
                Enter your best friend&apos;s name or favorite chaotic nickname to customize messages across all six pages.
              </p>

              <form onSubmit={handleSaveName} className="space-y-4">
                <div>
                  <label htmlFor="bestie-name-input" className="block text-xs font-bold mb-1.5 text-[#1E1B2E]">
                    Bestie Name / Nickname
                  </label>
                  <input
                    id="bestie-name-input"
                    type="text"
                    maxLength={28}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={DEFAULT_BESTIE_NAME}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#1E1B2E] text-[#1E1B2E] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF5C97]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#FFD6E8] text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer whitespace-nowrap"
                  >
                    Save Name
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playPop(460);
                      setNameInput(DEFAULT_BESTIE_NAME);
                      setBestieName(DEFAULT_BESTIE_NAME);
                      setCustomizeOpen(false);
                    }}
                    className="py-2.5 px-4 rounded-xl bg-white text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer whitespace-nowrap"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
