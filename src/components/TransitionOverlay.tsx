import { AnimatePresence, motion } from 'motion/react';
import { useBestie } from '../context/BestieContext';

export function TransitionOverlay() {
  const { transitionOverlay } = useBestie();

  return (
    <AnimatePresence>
      {transitionOverlay.visible && (
        <motion.div
          key="route-curtain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFD6E8]/95 backdrop-blur-sm px-6 pointer-events-auto"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0.85, rotate: -4, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.9, rotate: 3, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="bg-[#FFFBF2] scrap-card rounded-3xl px-8 py-6 max-w-md w-full text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#FFF099] border-2 border-[#1E1B2E] mb-3 text-3xl"
            >
              ✨
            </motion.div>
            <p className="font-display font-bold text-xl text-[#1E1B2E]">
              {transitionOverlay.message}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
