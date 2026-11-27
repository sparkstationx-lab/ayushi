import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingEmojiItem {
  id: number;
  emoji: string;
  left: number; // percentage
  size: number; // rem
  duration: number; // seconds
  delay: number; // seconds
  horizontalDrift: number; // pixels
}

const EMOJI_POOL = ['💖', '❤️', '💕', '✨', '🌸', '🧋', '🎂', '👑', '🥳', '💌', '💞', '🌟'];

export function FloatingLoveEmojis() {
  const items = useMemo<FloatingEmojiItem[]>(() => {
    return Array.from({ length: 18 }, (_, index) => {
      const emoji = EMOJI_POOL[index % EMOJI_POOL.length];
      const left = (index * 5.8) + (Math.random() * 4);
      const size = 1.2 + Math.random() * 1.6; // 1.2rem to 2.8rem
      const duration = 7 + Math.random() * 8; // 7s to 15s
      const delay = Math.random() * 6;
      const horizontalDrift = (Math.random() * 2 - 1) * 70;

      return {
        id: index,
        emoji,
        left,
        size,
        duration,
        delay,
        horizontalDrift,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{
            y: '105vh',
            x: `${item.left}%`,
            opacity: 0,
            scale: 0.5,
            rotate: -15,
          }}
          animate={{
            y: '-10vh',
            x: [`${item.left}%`, `${item.left + (item.horizontalDrift / 25)}%`, `${item.left}%`],
            opacity: [0, 0.85, 0.85, 0],
            scale: [0.6, 1.1, 1, 0.7],
            rotate: [-15, 20, -10, 15],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            fontSize: `${item.size}rem`,
            willChange: 'transform, opacity',
          }}
          className="select-none filter drop-shadow-sm"
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
