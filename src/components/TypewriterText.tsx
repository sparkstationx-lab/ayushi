import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
}

export function TypewriterText({ text, speedMs = 24, className = '' }: TypewriterTextProps) {
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    setDisplayedCount(0);
    if (!text) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayedCount(text.length);
      return;
    }

    const interval = setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => clearInterval(interval);
  }, [text, speedMs]);

  const isDone = displayedCount >= text.length;

  return (
    <span className={className}>
      {text.slice(0, displayedCount)}
      {!isDone && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1em] bg-[#FF5C97] align-middle ml-0.5 animate-pulse"
        />
      )}
    </span>
  );
}
