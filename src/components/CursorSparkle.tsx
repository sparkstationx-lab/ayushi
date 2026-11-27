import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface CursorSpark {
  id: number;
  x: number;
  y: number;
  symbol: string;
}

const SYMBOLS = ['✨', '⭐', '💖', '🌸', '🫧'];

export function CursorSparkle() {
  const [sparks, setSparks] = useState<CursorSpark[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handlePointerDown = (e: PointerEvent) => {
      // Only spawn decorative mini-spark when clicking non-input areas
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

      const id = Date.now() + Math.random();
      const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      setSparks((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY, symbol }]);
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {sparks.map((s) => (
          <motion.span
            key={s.id}
            initial={{ opacity: 0.95, scale: 0.4, x: s.x - 10, y: s.y - 10 }}
            animate={{ opacity: 0, scale: 1.25, x: s.x - 10, y: s.y - 38 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="fixed top-0 left-0 text-base select-none"
          >
            {s.symbol}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
