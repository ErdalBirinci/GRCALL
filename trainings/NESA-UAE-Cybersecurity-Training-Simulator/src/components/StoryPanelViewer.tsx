import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StoryPanel } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { KnowledgeCheckModal } from './KnowledgeCheckModal';
import { ChevronRight, ChevronLeft, Zap, Sparkles, HelpCircle } from 'lucide-react';

interface Props {
  panels: StoryPanel[];
  onComplete?: () => void;
  title?: string;
  onEarnXp?: (rewardXp: number) => void;
}

// Subtle Ken Burns motion variations based on panel index
const KEN_BURNS_VARIANTS = [
  {
    initial: { scale: 1.12, x: -15, y: -8 },
    animate: { scale: [1.12, 1.04, 1.08], x: [-15, 10, -5], y: [-8, 8, -2] },
  },
  {
    initial: { scale: 1.04, x: 12, y: 10 },
    animate: { scale: [1.04, 1.12, 1.06], x: [12, -12, 4], y: [10, -8, 2] },
  },
  {
    initial: { scale: 1.10, x: -10, y: 12 },
    animate: { scale: [1.10, 1.03, 1.09], x: [-10, 12, -4], y: [12, -10, 3] },
  },
  {
    initial: { scale: 1.05, x: 10, y: -10 },
    animate: { scale: [1.05, 1.14, 1.07], x: [10, -10, 2], y: [-10, 10, -3] },
  },
];

export const StoryPanelViewer: React.FC<Props> = ({ panels, onComplete, title, onEarnXp }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [passedChecks, setPassedChecks] = useState<Record<number, boolean>>({});
  const [showKnowledgeCheck, setShowKnowledgeCheck] = useState(false);

  if (!panels || panels.length === 0) return null;

  const activePanel = panels[currentStep];
  const isLastStep = currentStep === panels.length - 1;
  const hasKnowledgeCheck = !!activePanel.knowledgeCheck && !passedChecks[currentStep];

  const kbVariant = KEN_BURNS_VARIANTS[currentStep % KEN_BURNS_VARIANTS.length];

  const advanceStep = () => {
    if (isLastStep) {
      if (onComplete) onComplete();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (hasKnowledgeCheck) {
      setShowKnowledgeCheck(true);
    } else {
      advanceStep();
    }
  };

  const handleKnowledgeCheckPassed = (rewardXp: number) => {
    setPassedChecks((prev) => ({ ...prev, [currentStep]: true }));
    setShowKnowledgeCheck(false);
    if (onEarnXp) {
      onEarnXp(rewardXp);
    }
    advanceStep();
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="app-panel bg-white p-5 rounded-2xl relative overflow-hidden bg-halftone-dots space-y-4">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b-3 border-black">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-500 fill-yellow-400" />
          <h3 className="font-app-header text-xl text-black tracking-wide">
            {title || `STORY STORY — PANEL ${currentStep + 1} OF ${panels.length}`}
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          {panels.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`h-3 rounded-full border-2 border-black transition-all cursor-pointer ${
                idx === currentStep ? 'w-8 bg-yellow-400' : 'w-3 bg-gray-200 hover:bg-yellow-200'
              }`}
              title={p.knowledgeCheck ? 'Contains Knowledge Check' : `Go to Panel ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Knowledge Check Alert Banner if present on active panel */}
      {activePanel.knowledgeCheck && (
        <div className="bg-amber-100 border-2 border-black px-3 py-1.5 rounded-xl flex items-center justify-between font-sans-ui text-xs font-bold text-black shadow">
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
            ⚡ Knowledge Check Active on this panel! Answer question to proceed.
          </span>
          {passedChecks[currentStep] ? (
            <span className="bg-emerald-400 text-black px-2 py-0.5 rounded text-[11px]">
              PASSED ✓
            </span>
          ) : (
            <span className="bg-yellow-400 text-black px-2 py-0.5 rounded text-[11px]">
              PENDING
            </span>
          )}
        </div>
      )}

      {/* Story View Panel Frame with Ken Burns Pan & Zoom */}
      <div className="app-panel rounded-xl p-6 relative min-h-[240px] flex flex-col justify-between overflow-hidden shadow-lg border-3 border-black">
        {/* Animated Background Canvas with Ken Burns Pan & Zoom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, ...kbVariant.initial }}
            animate={{
              opacity: 1,
              scale: kbVariant.animate.scale,
              x: kbVariant.animate.x,
              y: kbVariant.animate.y,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 12,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className={`absolute inset-0 bg-gradient-to-br ${activePanel.panelBgGradient} bg-halftone-dots pointer-events-none -z-10`}
          />
        </AnimatePresence>

        {/* Inner Content Layer with Entrance Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col justify-between h-full space-y-4"
          >
            {/* Top Bar inside panel: Narration & Sound FX */}
            <div className="flex items-start justify-between gap-3">
              {activePanel.narrationText ? (
                <div className="bg-yellow-100 border-2 border-black px-3 py-1.5 font-app-header text-xs text-black uppercase tracking-wider max-w-max shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  📍 {activePanel.narrationText}
                </div>
              ) : (
                <div />
              )}

              {activePanel.soundFx && (
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 3 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 12 }}
                  className="bg-yellow-400 text-black border-2 border-black px-3 py-1 font-app-header text-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] app-pop flex items-center gap-1 z-10"
                >
                  <Sparkles className="w-4 h-4 fill-black" />
                  {activePanel.soundFx}
                </motion.div>
              )}
            </div>

            {/* Character & Speech Bubble Layout */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-5 my-2">
              <motion.div
                initial={{ scale: 0.85, x: -20, opacity: 0 }}
                animate={{ scale: 1, x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="shrink-0"
              >
                <CharacterAvatar
                  characterId={activePanel.characterId}
                  expression={activePanel.expression}
                  size="lg"
                />
              </motion.div>

              {/* Speech Bubble */}
              <motion.div
                initial={{ scale: 0.9, y: 10, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="speech-bubble bg-white rounded-2xl p-4 text-black flex-1 w-full relative border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <p className="font-app-body text-lg font-bold leading-snug">
                  "{activePanel.speechBubbleText}"
                </p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Action Button Navigation */}
        <div className="flex items-center justify-between pt-4 mt-2 border-t-2 border-black/20 z-10">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`app-btn px-4 py-1.5 rounded-xl text-sm flex items-center gap-1.5 ${
              currentStep === 0
                ? 'opacity-40 cursor-not-allowed bg-gray-200 text-gray-500'
                : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous Panel
          </button>

          <button
            onClick={handleNext}
            className={`app-btn px-6 py-2 rounded-xl text-black text-base flex items-center gap-2 font-bold ${
              hasKnowledgeCheck
                ? 'bg-amber-400 hover:bg-amber-300'
                : 'bg-yellow-400 hover:bg-yellow-300'
            }`}
          >
            {hasKnowledgeCheck ? 'Take Knowledge Check ⚡' : isLastStep ? 'Continue to Scenario' : 'Next Panel'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Modal Popup overlay when Knowledge Check is triggered */}
      {showKnowledgeCheck && activePanel.knowledgeCheck && (
        <KnowledgeCheckModal
          knowledgeCheck={activePanel.knowledgeCheck}
          onPassed={handleKnowledgeCheckPassed}
          onClose={() => setShowKnowledgeCheck(false)}
        />
      )}
    </div>
  );
};


