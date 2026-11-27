import { Sparkles, Volume2, VolumeX, UserPen } from 'lucide-react';
import { useBestie } from '../context/BestieContext';

export function UtilityDock() {
  const { soundMuted, toggleSound, openRandomSurprise, setCustomizeOpen } = useBestie();

  return (
    <div
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2"
      aria-label="Interactive controls"
    >
      <button
        type="button"
        onClick={() => setCustomizeOpen(true)}
        title="Personalize bestie name"
        aria-label="Personalize bestie name"
        className="h-11 px-3 rounded-xl bg-white text-[#1E1B2E] scrap-btn cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0"
      >
        <UserPen className="w-4 h-4" />
        <span className="hidden sm:inline">Name</span>
      </button>

      <button
        type="button"
        onClick={openRandomSurprise}
        title="Open random surprise"
        aria-label="Random surprise generator"
        className="h-11 px-3.5 rounded-xl bg-[#FFD6E8] text-[#1E1B2E] scrap-btn cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0"
      >
        <Sparkles className="w-4 h-4" />
        <span>Surprise</span>
      </button>

      <button
        type="button"
        onClick={toggleSound}
        title={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
        aria-label={soundMuted ? 'Unmute sound effects' : 'Mute sound effects'}
        className={`h-11 w-11 rounded-xl scrap-btn cursor-pointer inline-flex items-center justify-center shrink-0 ${
          soundMuted ? 'bg-slate-200 text-[#1E1B2E]/70' : 'bg-[#FFF099] text-[#1E1B2E]'
        }`}
      >
        {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
}
