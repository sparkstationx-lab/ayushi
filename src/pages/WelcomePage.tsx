import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useBestie } from '../context/BestieContext';
import { TypewriterText } from '../components/TypewriterText';
import { soundFx } from '../utils/soundFx';
import { triggerMicroConfetti } from '../utils/confettiFx';

const DODGE_QUIPS = [
  'Nope. Nice try.',
  'Wrong way! That exit is decorative.',
  'You really thought you could leave?',
  'This button is faster than your Wi-Fi.',
  'Okay, respect the cardio. Still not leaving.',
];

export function WelcomePage() {
  const {
    bestieName,
    navigateWithTransition,
    discoverEgg,
    setCustomizeOpen,
  } = useBestie();

  const [dodgePos, setDodgePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);

  const moveEscapeButton = (e?: React.SyntheticEvent) => {
    if (e && 'touches' in e) {
      e.preventDefault();
    }
    soundFx.playBoing();

    const nextCount = dodgeCount + 1;
    setDodgeCount(nextCount);

    const randomX = (Math.random() * 2 - 1) * 340;
    const randomY = (Math.random() * 2 - 1) * 260;
    setDodgePos({ x: randomX, y: randomY });

    if (nextCount === 5) {
      discoverEgg('dodge-master', 'Chased the Runaway NO Button 5 times!');
    }
  };

  const handleCuriousClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFx.playCorrect();
    triggerMicroConfetti(e.clientX, e.clientY);
    navigateWithTransition('/verify', 'Checking your Bestie Credentials...');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.28 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24 flex items-center justify-center min-h-[80vh]"
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col justify-between bg-[#FFFBF2] scrap-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1E1B2E]/70 mb-4">
            <span>Top-Secret Friendship Portal</span>
            <span aria-hidden="true">·</span>
            <span>Dedicated to {bestieName}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setCustomizeOpen(true)}
              className="underline decoration-[#FF5C97] decoration-2 underline-offset-2 hover:text-[#FF5C97] cursor-pointer"
            >
              Edit Name
            </button>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[#1E1B2E] text-balance mb-4">
            A tiny game for my best friend Ayushi
          </h1>

          <p className="text-base sm:text-lg text-[#1E1B2E]/85 leading-relaxed min-h-[3.5rem] mb-6">
            <TypewriterText
              text="Welcome to the most unnecessarily important website ever created."
              speedMs={20}
            />
          </p>
        </div>

        {/* Interactive Button Playground */}
        <div className="bg-[#E6DEFF]/55 border-2 border-[#1E1B2E] rounded-2xl p-5 sm:p-6 relative">
          <div className="flex flex-wrap items-center gap-4 min-h-[76px] relative">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleCuriousClick}
              className="px-6 py-3.5 rounded-2xl bg-[#FF5C97] text-white font-display font-bold text-base scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap z-10"
            >
              <span>YES</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              onMouseEnter={moveEscapeButton}
              onTouchStart={moveEscapeButton}
              onClick={() => {
                soundFx.playPop(520);
                navigateWithTransition('/verify', 'Nice keyboard skills! Entering anyway...');
              }}
              animate={{ x: dodgePos.x, y: dodgePos.y }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className="px-5 py-3.5 rounded-2xl bg-white text-[#1E1B2E] font-display font-bold text-base scrap-btn cursor-pointer whitespace-nowrap z-20"
            >
              NO
            </motion.button>
          </div>

          <div className="mt-4 pt-3 border-t border-[#1E1B2E]/15 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#1E1B2E]/80">
            <span>
              {dodgeCount > 0
                ? DODGE_QUIPS[(dodgeCount - 1) % DODGE_QUIPS.length]
                : 'Warning: The NO button runs away everywhere on the page.'}
            </span>
            <button
              type="button"
              onClick={() => navigateWithTransition('/verify')}
              className="font-bold text-[#1E1B2E] underline decoration-[#FF5C97] decoration-2 underline-offset-2 hover:text-[#FF5C97] cursor-pointer whitespace-nowrap"
            >
              Accessible skip: Enter Verification →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
