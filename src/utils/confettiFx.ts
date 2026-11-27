import confetti from 'canvas-confetti';

const PASTEL_COLORS = ['#FF5C97', '#FFD6E8', '#A78BFA', '#FFE066', '#60D5FA', '#6EE7B7'];

export function triggerMicroConfetti(clientX?: number, clientY?: number): void {
  const x = clientX && typeof window !== 'undefined' ? clientX / window.innerWidth : 0.5;
  const y = clientY && typeof window !== 'undefined' ? clientY / window.innerHeight : 0.5;

  confetti({
    particleCount: 28,
    spread: 60,
    origin: { x, y },
    colors: PASTEL_COLORS,
    disableForReducedMotion: true,
    scalar: 0.85,
  });
}

export function triggerCelebrationConfetti(): void {
  confetti({
    particleCount: 70,
    spread: 90,
    origin: { y: 0.6 },
    colors: PASTEL_COLORS,
    disableForReducedMotion: true,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.65 },
      colors: PASTEL_COLORS,
      disableForReducedMotion: true,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.65 },
      colors: PASTEL_COLORS,
      disableForReducedMotion: true,
    });
  }, 220);
}

export function triggerSideCornerPartyBomber(): void {
  // Left corner burst
  confetti({
    particleCount: 35,
    angle: 55,
    spread: 60,
    origin: { x: 0, y: 0.85 },
    colors: PASTEL_COLORS,
    disableForReducedMotion: true,
    scalar: 1,
  });
  // Right corner burst
  confetti({
    particleCount: 35,
    angle: 125,
    spread: 60,
    origin: { x: 1, y: 0.85 },
    colors: PASTEL_COLORS,
    disableForReducedMotion: true,
    scalar: 1,
  });
}
