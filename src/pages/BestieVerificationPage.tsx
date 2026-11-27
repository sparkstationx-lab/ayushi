import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MailOpen, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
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
  const [isOpenPostcard, setIsOpenPostcard] = useState(false);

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
    setIsOpenPostcard(false);
  };

  const handleOpenPostcard = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundFx.playFanfare();
    triggerCelebrationConfetti();
    setIsOpenPostcard(true);
    spawnFloatingEmoji('💌', e.clientX, e.clientY);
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
        ) : !isOpenPostcard ? (
          /* Postcard Closed View */
          <motion.div
            key="postcard-closed"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="bg-[#FFD6E8] scrap-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-6 right-8 w-20 h-24 bg-white border-2 border-[#1E1B2E] rotate-6 p-2 flex flex-col items-center justify-center shadow-sm">
              <span className="text-2xl">💌</span>
              <span className="text-[10px] font-mono-code font-bold mt-1">SPECIAL</span>
              <span className="text-[10px] font-mono-code font-bold">DELIVERY</span>
            </div>

            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FFF099] border-2 border-[#1E1B2E] mb-4">
              <ShieldCheck className="w-8 h-8 text-[#FF5C97]" />
            </div>

            <p className="font-mono-code text-xs font-bold text-[#1E1B2E]/75 mb-2">
              QUIZ COMPLETED · CLEARANCE GRANTED
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E1B2E] mb-3">
              You Have a Special Postcard from Ayushi&apos;s Bestie Portal!
            </h2>
            <p className="text-base text-[#1E1B2E]/85 max-w-lg mx-auto mb-8">
              Congratulations on passing the verification test with flying colors. A sealed postcard is waiting to be opened.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenPostcard}
                className="px-8 py-4 rounded-2xl bg-[#FF5C97] text-white font-display font-extrabold text-lg scrap-btn cursor-pointer inline-flex items-center gap-2"
              >
                <MailOpen className="w-5 h-5" />
                <span>Open Postcard</span>
              </motion.button>
              <button
                type="button"
                onClick={handleRestart}
                className="px-5 py-4 rounded-2xl bg-white text-[#1E1B2E] font-bold text-sm scrap-btn cursor-pointer inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* Postcard Open & Letter Popping Up View */
          <motion.div
            key="postcard-open-letter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="bg-[#FFFBF2] scrap-card rounded-3xl p-7 sm:p-10 relative overflow-hidden border-4 border-[#FF5C97]"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-dashed border-[#1E1B2E]/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5C97] inline-block" />
                  <span className="font-mono-code text-xs font-bold text-[#1E1B2E]/70">
                    AIRMAIL · FROM YOUR FAVORITE BESTIE
                  </span>
                </div>
                <span className="text-2xl">✨</span>
              </div>

              <div className="space-y-4 text-[#1E1B2E] font-medium leading-relaxed text-base sm:text-lg">
                <p className="font-display font-extrabold text-2xl text-[#1E1B2E]">
                  Happy Birthday, Ayushi ❤️
                </p>
                <p>
                  I honestly hope life is always kind to you and gives you a million reasons to smile. You deserve the kind of happiness that stays, the kind of people who genuinely care about you, and the kind of love that makes you feel safe and appreciated.
                </p>
                <p>
                  I&apos;m really glad our paths crossed. You have slowly become someone whose presence means a lot to me, someone I enjoy talking to even when there&apos;s nothing particular to talk about. Somehow, even the most ordinary conversations with you feel special, and I think that&apos;s a beautiful thing.
                </p>
                <p>
                  I hope this year brings you closer to everything you&apos;ve ever wished for. I hope you experience beautiful moments, achieve everything you&apos;re working towards, and never have to doubt how wonderful you are.
                </p>
                <p>
                  And selfishly, I hope I get to be a part of many more of your birthdays, your happiness, your random stories, and all those little moments that make life memorable.
                </p>
                <p>
                  Keep smiling, keep being yourself, and always remember that you deserve nothing but the best.
                </p>
                <p className="pt-2 font-display font-bold text-[#FF5C97]">
                  Happy Birthday once again, Ayushi. I&apos;m really happy you exist. ❤️
                </p>
              </div>
            </motion.div>

            {/* Bottom Actions */}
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
