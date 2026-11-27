import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useBestie } from '../context/BestieContext';
import { soundFx } from '../utils/soundFx';
import { triggerMicroConfetti } from '../utils/confettiFx';

interface StickerItem {
  id: string;
  label: string;
  emoji: string;
  reaction: string;
  bg: string;
  className: string;
  rotate: number;
  isEgg?: boolean;
}

const MARGIN_STICKERS: StickerItem[] = [
  {
    id: 'sticker-coffee',
    label: 'Iced Coffee Sticker',
    emoji: '🧋',
    reaction: '🧋',
    bg: '#CBEFFF',
    className: 'hidden xl:flex top-28 left-6',
    rotate: -10,
  },
  {
    id: 'sticker-frog',
    label: 'Secret Crowned Frog',
    emoji: '🐸',
    reaction: '👑',
    bg: '#CCF5DF',
    className: 'hidden xl:flex bottom-28 left-8',
    rotate: 8,
    isEgg: true,
  },
  {
    id: 'sticker-star',
    label: 'Sparkle Star Sticker',
    emoji: '⭐',
    reaction: '🌟',
    bg: '#FFF099',
    className: 'hidden xl:flex top-32 right-7',
    rotate: 11,
  },
  {
    id: 'sticker-heart',
    label: 'Bestie Heart Sticker',
    emoji: '💖',
    reaction: '🫶',
    bg: '#FFD6E8',
    className: 'hidden xl:flex bottom-44 right-8',
    rotate: -8,
  },
];

export function FloatingDoodles() {
  const { floatingReactions, spawnFloatingEmoji, discoverEgg, eggToast } = useBestie();
  const [stickerPoppedId, setStickerPoppedId] = useState<string | null>(null);

  const handleStickerClick = (sticker: StickerItem, e: React.MouseEvent<HTMLButtonElement>) => {
    setStickerPoppedId(sticker.id);
    setTimeout(() => setStickerPoppedId(null), 350);

    if (sticker.isEgg) {
      discoverEgg('crowned-frog', 'You poked the Secret Crowned Frog!', e.clientX, e.clientY);
      return;
    }

    soundFx.playPop(580 + Math.random() * 180);
    spawnFloatingEmoji(sticker.reaction, e.clientX, e.clientY);
    triggerMicroConfetti(e.clientX, e.clientY);
  };

  return (
    <>
      {/* Clickable Margin Stickers (Desktop wide viewports so content never overlaps) */}
      <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden" aria-hidden="false">
        {MARGIN_STICKERS.map((sticker, idx) => (
          <motion.button
            key={sticker.id}
            type="button"
            aria-label={sticker.label}
            title={`Click me: ${sticker.label}`}
            onClick={(e) => handleStickerClick(sticker, e)}
            initial={{ rotate: sticker.rotate }}
            animate={{
              y: [0, idx % 2 === 0 ? -7 : 7, 0],
              rotate: [sticker.rotate, sticker.rotate + (idx % 2 === 0 ? 4 : -4), sticker.rotate],
              scale: stickerPoppedId === sticker.id ? 1.28 : 1,
            }}
            transition={{
              y: { duration: 3.6 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 4.2 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 0.16 },
            }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            style={{ backgroundColor: sticker.bg }}
            className={`pointer-events-auto absolute ${sticker.className} w-14 h-14 rounded-2xl scrap-card-sm items-center justify-center text-2xl cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#1E1B2E]`}
          >
            {sticker.emoji}
          </motion.button>
        ))}

        {/* Floating Click Emoji Reactions */}
        <AnimatePresence>
          {floatingReactions.map((item) => (
            <motion.span
              key={item.id}
              initial={{ opacity: 1, scale: 0.6, x: item.x - 14, y: item.y - 14 }}
              animate={{
                opacity: 0,
                scale: 1.5,
                x: item.x - 14 + (Math.random() * 36 - 18),
                y: item.y - 95,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              className="fixed top-0 left-0 text-2xl pointer-events-none select-none z-50"
            >
              {item.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Easter Egg Discovery Toast */}
      <AnimatePresence>
        {eggToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#CCF5DF] text-[#1E1B2E] px-5 py-3 rounded-2xl scrap-card-sm font-semibold text-sm flex items-center gap-2 max-w-[90vw]"
            role="status"
          >
            <span aria-hidden="true">🥚</span>
            <span>{eggToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
