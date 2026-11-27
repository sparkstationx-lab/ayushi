import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { VERIFICATION_QUESTIONS, QuizOption } from '../data/bestieContent';
import { useBestie } from '../context/BestieContext';
import { soundFx } from '../utils/soundFx';
import { triggerCelebrationConfetti, triggerMicroConfetti } from '../utils/confettiFx';

export function BestieVerificationPage() {
  const { bestieName, navigateWithTransition, setQuizVerified, spawnFloatingEmoji } = useBestie();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [reactionBox, setReactionBox] = useState<{
    isCorrect: boolean;
    text: string;
  } | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentQ = VERIFICATION_QUESTIONS[currentIdx];
  const progressPercent = completed
    ? 100
    : Math.round(((currentIdx + (reactionBox?.isCorrect ? 1 : 0)) / VERIFICATION_QUESTIONS.length) * 100);

  const handleSelectOption = (opt: QuizOption, e: React.MouseEvent<HTMLButtonElement>) => {
    if (reactionBox?.isCorrect) return;
    setSelectedOptionId(opt.id);

    if (opt.isCorrect) {
      soundFx.playCorrect();
      triggerMicroConfetti(e.clientX, e.clientY);
      spawnFloatingEmoji('🎉', e.clientX, e.clientY);
      setReactionBox({ isCorrect: true, text: opt.reaction });
    } else {
      soundFx.playWrong();
      setWrongAttempts((prev) => prev + 1);
      setShakingId(opt.id);
      setTimeout(() => setShakingId(null), 420);
      spawnFloatingEmoji('🚨', e.clientX, e.clientY);
      setReactionBox({ isCorrect: false, text: opt.reaction });
    }
  };

  const handleNext = () => {
    soundFx.playPop(600);
    if (currentIdx + 1 < VERIFICATION_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setReactionBox(null);
    } else {
      setCompleted(true);
      setQuizVerified(true);
      soundFx.playFanfare();
      triggerCelebrationConfetti();
    }
  };

  const handleRestart = () => {
    soundFx.playPop(500);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setWrongAttempts(0);
    setReactionBox(null);
    setCompleted(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.28 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-24"
    >
      {/* Page Header & Animated Trust Meter */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#1E1B2E]/65 mb-2">
          Stage 02 · Security Clearance Check
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E1B2E] text-balance mb-4">
          Bestie Verification Protocol
        </h1>

        <div className="bg-white scrap-card-sm rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span>Bestie Trust Meter</span>
            <span className="font-mono-code tabular-nums">{progressPercent}% Verified</span>
          </div>
          <div className="w-full h-4 bg-[#FFFBF2] border-2 border-[#1E1B2E] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#FF5C97]"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!completed ? (
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="bg-[#FFFBF2] scrap-card rounded-3xl p-6 sm:p-8"
          >
            <p className="text-xs font-semibold text-[#1E1B2E]/65 mb-2">
              {currentQ.subtitle}
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1E1B2E] mb-6 leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isShaking = shakingId === opt.id;
                const showCorrectStyle = isSelected && opt.isCorrect && reactionBox?.isCorrect;
                const showWrongStyle = isSelected && !opt.isCorrect && reactionBox && !reactionBox.isCorrect;

                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(reactionBox?.isCorrect)}
                    onClick={(e) => handleSelectOption(opt, e)}
                    animate={isShaking ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`w-full text-left p-4 rounded-2xl scrap-btn cursor-pointer flex items-start gap-3 transition-colors ${
                      showCorrectStyle
                        ? 'bg-[#CCF5DF]'
                        : showWrongStyle
                        ? 'bg-[#FFD6E8]'
                        : 'bg-white hover:bg-[#FFF099]/60'
                    }`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#E6DEFF] border-2 border-[#1E1B2E] flex items-center justify-center font-mono-code text-xs font-bold shrink-0 mt-0.5 uppercase">
                      {opt.id}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1E1B2E] leading-snug">
                      {opt.text}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Reaction Bubble */}
            <AnimatePresence>
              {reactionBox && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`mt-6 p-4 sm:p-5 rounded-2xl border-2 border-[#1E1B2E] flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    reactionBox.isCorrect ? 'bg-[#CCF5DF]' : 'bg-[#FFF099]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {reactionBox.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#1E1B2E] shrink-0 mt-0.5" />
                    ) : (
                      <ShieldAlert className="w-5 h-5 text-[#1E1B2E] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-display font-bold text-sm text-[#1E1B2E]">
                        {reactionBox.isCorrect ? 'Verified!' : 'Suspicious Answer Alert'}
                      </p>
                      <p className="text-sm text-[#1E1B2E]/90 mt-0.5">{reactionBox.text}</p>
                    </div>
                  </div>

                  {reactionBox.isCorrect && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2.5 rounded-xl bg-[#1E1B2E] text-white font-bold text-sm scrap-btn cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>
                        {currentIdx + 1 === VERIFICATION_QUESTIONS.length
                          ? 'See Final Verdict'
                          : 'Next Question'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="final-certificate"
            initial={{ opacity: 0, scale: 0.9, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="bg-[#FFF099] scrap-card rounded-3xl p-7 sm:p-10 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white border-2 border-[#1E1B2E] mb-4">
              <ShieldCheck className="w-8 h-8 text-[#FF5C97]" />
            </div>

            <p className="font-mono-code text-xs font-bold text-[#1E1B2E]/75 mb-2">
              OFFICIAL CLEARANCE GRANTED
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E1B2E] mb-3">
              {bestieName} is 100% Certified Bestie™
            </h2>
            <p className="text-base text-[#1E1B2E]/85 max-w-xl mx-auto mb-6">
              {wrongAttempts === 0
                ? 'Zero wrong answers?! Scarily accurate. Either you know our lore by heart or you are reading my mind.'
                : `You triggered ${wrongAttempts} suspicious ${
                    wrongAttempts === 1 ? 'answer' : 'answers'
                  } along the way, but your chaotic energy still passed background screening.`}
            </p>

            <div className="bg-[#FFFBF2] border-2 border-[#1E1B2E] rounded-2xl p-5 max-w-lg mx-auto mb-7 text-left text-sm space-y-1.5">
              <p>
                <strong>Clearance Level:</strong> Unlimited Iced Coffee &amp; 2 AM Gossip
              </p>
              <p>
                <strong>Wrong Answers Survived:</strong>{' '}
                <span className="font-mono-code tabular-nums">{wrongAttempts}</span>
              </p>
              <p>
                <strong>Legal Disclaimer:</strong> Bestie status cannot be revoked due to terrible parking or forgetting Tupperware.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigateWithTransition('/secret')}
                className="px-6 py-3.5 rounded-2xl bg-[#CCF5DF] text-[#1E1B2E] font-display font-bold text-base scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>A Personalized Note</span>
                <Sparkles className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="px-5 py-3.5 rounded-2xl bg-white text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
