import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  DEFAULT_BESTIE_NAME,
  MUSEUM_EXHIBITS,
  PolaroidExhibit,
  RANDOM_SURPRISES,
  ROUTE_TRANSITION_LABELS,
  SurpriseNote,
} from '../data/bestieContent';
import { soundFx } from '../utils/soundFx';
import { triggerMicroConfetti, triggerSideCornerPartyBomber } from '../utils/confettiFx';

export interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
  y: number;
}

interface BestieContextValue {
  bestieName: string;
  setBestieName: (name: string) => void;
  soundMuted: boolean;
  toggleSound: () => void;
  discoveredEggs: string[];
  discoverEgg: (eggId: string, label: string, clientX?: number, clientY?: number) => void;
  flippedCardIds: string[];
  markCardFlipped: (id: string) => void;
  roastsSurvived: number;
  incrementRoastsSurvived: () => void;
  quizVerified: boolean;
  setQuizVerified: (verified: boolean) => void;
  exhibits: PolaroidExhibit[];
  updateExhibit: (id: string, patch: Partial<PolaroidExhibit>) => void;
  resetExhibits: () => void;
  navigateWithTransition: (to: string, customMessage?: string) => void;
  transitionOverlay: { visible: boolean; message: string };
  activeSurprise: SurpriseNote | null;
  openRandomSurprise: () => void;
  closeSurprise: () => void;
  customizeOpen: boolean;
  setCustomizeOpen: (open: boolean) => void;
  floatingReactions: FloatingReaction[];
  spawnFloatingEmoji: (emoji: string, x?: number, y?: number) => void;
  eggToast: string | null;
}

const BestieContext = createContext<BestieContextValue | null>(null);

export const TOTAL_EASTER_EGGS = 5;

export function BestieProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [bestieName, setBestieNameState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('bestie_custom_name') || DEFAULT_BESTIE_NAME;
    }
    return DEFAULT_BESTIE_NAME;
  });

  const [soundMuted, setSoundMuted] = useState<boolean>(() => soundFx.isMuted());
  const [discoveredEggs, setDiscoveredEggs] = useState<string[]>([]);
  const [flippedCardIds, setFlippedCardIds] = useState<string[]>([]);
  const [roastsSurvived, setRoastsSurvived] = useState<number>(0);
  const [quizVerified, setQuizVerified] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      triggerSideCornerPartyBomber();
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const [exhibits, setExhibits] = useState<PolaroidExhibit[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('bestie_custom_exhibits');
        if (saved) {
          const parsed = JSON.parse(saved) as PolaroidExhibit[];
          if (Array.isArray(parsed) && parsed.length === MUSEUM_EXHIBITS.length) {
            return parsed;
          }
        }
      } catch {
        // Fallback to default exhibits
      }
    }
    return MUSEUM_EXHIBITS;
  });

  const [transitionOverlay, setTransitionOverlay] = useState<{ visible: boolean; message: string }>({
    visible: false,
    message: '',
  });
  const [activeSurprise, setActiveSurprise] = useState<SurpriseNote | null>(null);
  const [customizeOpen, setCustomizeOpen] = useState<boolean>(false);
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [eggToast, setEggToast] = useState<string | null>(null);

  const setBestieName = useCallback((name: string) => {
    const clean = name.trim() || DEFAULT_BESTIE_NAME;
    setBestieNameState(clean);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('bestie_custom_name', clean);
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      if (!next) {
        soundFx.playPop(640);
      }
      return next;
    });
  }, []);

  const spawnFloatingEmoji = useCallback((emoji: string, x?: number, y?: number) => {
    const id = Date.now() + Math.random();
    const posX = x ?? (typeof window !== 'undefined' ? window.innerWidth * 0.5 : 400);
    const posY = y ?? (typeof window !== 'undefined' ? window.innerHeight * 0.5 : 300);

    setFloatingReactions((prev) => [...prev.slice(-14), { id, emoji, x: posX, y: posY }]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((item) => item.id !== id));
    }, 1100);
  }, []);

  const discoverEgg = useCallback(
    (eggId: string, label: string, clientX?: number, clientY?: number) => {
      soundFx.playCorrect();
      triggerMicroConfetti(clientX, clientY);
      spawnFloatingEmoji('🥚', clientX, clientY);

      setDiscoveredEggs((prev) => {
        const isNew = !prev.includes(eggId);
        const next = isNew ? [...prev, eggId] : prev;
        setEggToast(
          isNew
            ? `Secret Egg Found (${next.length}/${TOTAL_EASTER_EGGS}): ${label}`
            : `Already discovered: ${label} (${prev.length}/${TOTAL_EASTER_EGGS})`
        );
        return next;
      });
    },
    [spawnFloatingEmoji]
  );

  useEffect(() => {
    if (!eggToast) return;
    const t = setTimeout(() => setEggToast(null), 3200);
    return () => clearTimeout(t);
  }, [eggToast]);

  const markCardFlipped = useCallback((id: string) => {
    setFlippedCardIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const incrementRoastsSurvived = useCallback(() => {
    setRoastsSurvived((prev) => prev + 1);
  }, []);

  const updateExhibit = useCallback((id: string, patch: Partial<PolaroidExhibit>) => {
    setExhibits((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, ...patch } : item));
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem('bestie_custom_exhibits', JSON.stringify(next));
        } catch {
          // Ignore storage quota errors for large custom images
        }
      }
      return next;
    });
  }, []);

  const resetExhibits = useCallback(() => {
    setExhibits(MUSEUM_EXHIBITS);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('bestie_custom_exhibits');
    }
  }, []);

  const navigateWithTransition = useCallback(
    (to: string, customMessage?: string) => {
      if (location.pathname === to) {
        soundFx.playPop(520);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      soundFx.playPop(620);
      const message = customMessage || ROUTE_TRANSITION_LABELS[to] || 'Teleporting...';
      setTransitionOverlay({ visible: true, message });

      setTimeout(() => {
        navigate(to);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 360);

      setTimeout(() => {
        setTransitionOverlay({ visible: false, message: '' });
      }, 760);
    },
    [location.pathname, navigate]
  );

  const openRandomSurprise = useCallback(() => {
    soundFx.playFanfare();
    triggerMicroConfetti();
    const randomIndex = Math.floor(Math.random() * RANDOM_SURPRISES.length);
    setActiveSurprise(RANDOM_SURPRISES[randomIndex]);
  }, []);

  const closeSurprise = useCallback(() => {
    soundFx.playPop(440);
    setActiveSurprise(null);
  }, []);

  return (
    <BestieContext.Provider
      value={{
        bestieName,
        setBestieName,
        soundMuted,
        toggleSound,
        discoveredEggs,
        discoverEgg,
        flippedCardIds,
        markCardFlipped,
        roastsSurvived,
        incrementRoastsSurvived,
        quizVerified,
        setQuizVerified,
        exhibits,
        updateExhibit,
        resetExhibits,
        navigateWithTransition,
        transitionOverlay,
        activeSurprise,
        openRandomSurprise,
        closeSurprise,
        customizeOpen,
        setCustomizeOpen,
        floatingReactions,
        spawnFloatingEmoji,
        eggToast,
      }}
    >
      {children}
    </BestieContext.Provider>
  );
}

export function useBestie(): BestieContextValue {
  const ctx = useContext(BestieContext);
  if (!ctx) {
    throw new Error('useBestie must be used inside BestieProvider');
  }
  return ctx;
}
