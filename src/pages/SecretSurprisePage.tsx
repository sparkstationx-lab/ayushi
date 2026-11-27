import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gift, Home, LockOpen, PartyPopper, RotateCcw, Sparkles } from 'lucide-react';
import { TOTAL_EASTER_EGGS, useBestie } from '../context/BestieContext';
import { soundFx } from '../utils/soundFx';
import { triggerCelebrationConfetti } from '../utils/confettiFx';

export function SecretSurprisePage() {
  const {
    bestieName,
    quizVerified,
    flippedCardIds,
    roastsSurvived,
    discoveredEggs,
    discoverEgg,
    navigateWithTransition,
    spawnFloatingEmoji,
  } = useBestie();

  const [revealed, setRevealed] = useState(false);
  const [emojiBurstKey, setEmojiBurstKey] = useState(0);

  const handleOpenVault = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFx.playFanfare();
    triggerCelebrationConfetti();
    setRevealed(true);
    setEmojiBurstKey((k) => k + 1);
    spawnFloatingEmoji('🎊', e.clientX, e.clientY);
  };

  const handleReplayConfetti = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFx.playFanfare();
    triggerCelebrationConfetti();
    setEmojiBurstKey((k) => k + 1);
    spawnFloatingEmoji('💖', e.clientX, e.clientY);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.28 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-24 relative"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold text-[#1E1B2E]/65 mb-2">
          Stage 06 · Final Destination
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#1E1B2E] text-balance">
          The Top-Secret Bestie Vault
        </h1>
      </div>

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="locked-vault"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
            className="bg-[#E6DEFF] scrap-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{ rotate: [-3, 3, -3], y: [0, -6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-[#FFF099] border-2 border-[#1E1B2E] text-5xl mb-6"
            >
              🎁
            </motion.div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E1B2E] mb-3">
              One Mysterious Button Remains
            </h2>
            <p className="text-base text-[#1E1B2E]/80 max-w-md mx-auto mb-8">
              Warning: Pressing this button may cause spontaneous smiling, excessive confetti, and permanent friendship obligations.
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.06, rotate: -1 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleOpenVault}
              className="px-8 py-5 rounded-2xl bg-[#FF5C97] text-white font-display font-extrabold text-lg sm:text-xl scrap-btn cursor-pointer inline-flex items-center gap-3"
            >
              <Gift className="w-6 h-6" />
              <span>UNLOCK THE SECRET SURPRISE</span>
              <Sparkles className="w-5 h-5" />
            </motion.button>

            {/* Sneaky 4th Easter Egg button in the corner */}
            <div className="mt-8">
              <button
                type="button"
                onClick={(e) =>
                  discoverEgg('vault-duck', 'Found the Sneaky Rubber Duck guarding the vault!', e.clientX, e.clientY)
                }
                title="Suspicious rubber duck"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1B2E]/65 hover:text-[#1E1B2E] cursor-pointer px-3 py-1.5 rounded-xl hover:bg-white/60 transition-colors"
              >
                <span>🦆</span>
                <span>Psst... poke the vault guard duck</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="revealed-surprise"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="bg-[#FFD6E8] scrap-card rounded-3xl p-6 sm:p-10 text-center relative overflow-hidden"
          >
            {/* Floating Celebration Emojis */}
            <div key={emojiBurstKey} className="pointer-events-none flex justify-center gap-4 text-3xl mb-5">
              {['💖', '🎉', '🧋', '✨', '👑'].map((emoji, i) => (
                <motion.span
                  key={emoji}
                  initial={{ y: 20, opacity: 0, scale: 0.5 }}
                  animate={{ y: [0, -10, 0], opacity: 1, scale: 1 }}
                  transition={{
                    y: { duration: 1.8 + i * 0.2, repeat: Infinity, ease: 'easeInOut' },
                    opacity: { duration: 0.3, delay: i * 0.08 },
                    scale: { duration: 0.3, delay: i * 0.08 },
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>

            <div className="bg-[#FFFBF2] border-2 border-[#1E1B2E] rounded-2xl p-6 sm:p-9 mb-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF5C97] mb-3">
                <LockOpen className="w-4 h-4" />
                <span>SECRET MESSAGE UNLOCKED FOR {bestieName.toUpperCase()}</span>
              </div>

              <p className="text-base sm:text-lg text-[#1E1B2E]/85 leading-relaxed max-w-2xl mx-auto mb-6">
                Behind all the quizzes, mild roasts, and chaotic polaroids, thank you for being the person who makes every ordinary hangout feel like an iconic story worth retelling forever. No refunds, no exchanges, and no escaping this friendship.
              </p>

              <blockquote className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E1B2E] bg-[#FFF099] border-2 border-[#1E1B2E] rounded-2xl p-5 sm:p-6 text-balance">
                &ldquo;Congratulations! You survived my nonsense. Unfortunately, you&apos;re still my bestie.&rdquo;
              </blockquote>
            </div>

            {/* Bestie Journey Recap Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 text-left">
              <div className="bg-white border-2 border-[#1E1B2E] rounded-2xl p-3.5">
                <p className="text-[11px] font-bold text-[#1E1B2E]/65">Clearance</p>
                <p className="font-display font-bold text-base text-[#1E1B2E] mt-0.5">
                  {quizVerified ? 'Verified 100%' : 'Honorary Pass'}
                </p>
              </div>
              <div className="bg-white border-2 border-[#1E1B2E] rounded-2xl p-3.5">
                <p className="text-[11px] font-bold text-[#1E1B2E]/65">Polaroids Flipped</p>
                <p className="font-display font-bold text-base text-[#1E1B2E] mt-0.5 font-mono-code tabular-nums">
                  {flippedCardIds.length} / 6
                </p>
              </div>
              <div className="bg-white border-2 border-[#1E1B2E] rounded-2xl p-3.5">
                <p className="text-[11px] font-bold text-[#1E1B2E]/65">Roasts Survived</p>
                <p className="font-display font-bold text-base text-[#1E1B2E] mt-0.5 font-mono-code tabular-nums">
                  {roastsSurvived}
                </p>
              </div>
              <div className="bg-white border-2 border-[#1E1B2E] rounded-2xl p-3.5">
                <p className="text-[11px] font-bold text-[#1E1B2E]/65">Easter Eggs</p>
                <p className="font-display font-bold text-base text-[#1E1B2E] mt-0.5 font-mono-code tabular-nums">
                  {discoveredEggs.length} / {TOTAL_EASTER_EGGS}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReplayConfetti}
                className="px-5 py-3 rounded-2xl bg-[#FFF099] text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <PartyPopper className="w-4 h-4" />
                <span>More Confetti!</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playPop(450);
                  setRevealed(false);
                }}
                className="px-4 py-3 rounded-2xl bg-white text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Re-Lock Box</span>
              </button>

              <button
                type="button"
                onClick={() => navigateWithTransition('/')}
                className="px-5 py-3 rounded-2xl bg-[#1E1B2E] text-white font-bold text-sm scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                <span>Back to Welcome</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
