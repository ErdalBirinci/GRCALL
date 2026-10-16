import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScenarioPanelData, ChoiceOption } from '../types';
import { CHARACTERS } from '../data/characters';
import { InteractiveMinigame } from './InteractiveMinigame';
import { GlossaryHighlighter } from './GlossaryHighlighter';
import { ProTipSidebar } from './ProTipSidebar';
import { soundFx } from '../utils/audioSynth';

interface ScenarioPanelProps {
  panel: ScenarioPanelData;
  panelIndex: number;
  totalPanels: number;
  onNextPanel: (targetPanelId?: string) => void;
  onPrevPanel: () => void;
  onCompleteChapter: () => void;
  onAwardXp: (amount: number) => void;
  onOpenKnowledgeCheck?: () => void;
}

export const ScenarioPanel: React.FC<ScenarioPanelProps> = ({
  panel,
  panelIndex,
  totalPanels,
  onNextPanel,
  onPrevPanel,
  onCompleteChapter,
  onAwardXp,
  onOpenKnowledgeCheck,
}) => {
  const speaker = CHARACTERS[panel.speakerId] || CHARACTERS.maya;
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [choiceAnswered, setChoiceAnswered] = useState(false);
  const [selectedBranchTarget, setSelectedBranchTarget] = useState<string | null>(null);
  const [selectedBranchLabel, setSelectedBranchLabel] = useState<string | null>(null);
  const [minigameCompleted, setMinigameCompleted] = useState(false);
  const [showProTipSidebar, setShowProTipSidebar] = useState(false);

  // Reset local interactive state whenever panel ID changes
  useEffect(() => {
    setSelectedChoiceId(null);
    setChoiceAnswered(false);
    setSelectedBranchTarget(null);
    setSelectedBranchLabel(null);
    setMinigameCompleted(false);
  }, [panel.id]);

  const isLastPanel = panelIndex === totalPanels - 1;

  const handleSelectChoice = (choice: ChoiceOption) => {
    if (choiceAnswered) return;
    setSelectedChoiceId(choice.id);
    setChoiceAnswered(true);

    if (choice.nextPanelId) {
      setSelectedBranchTarget(choice.nextPanelId);
      setSelectedBranchLabel(choice.branchLabel || choice.branchOutcomeText || `Branch Target: ${choice.nextPanelId}`);
    }

    if (choice.isCorrect) {
      soundFx.playSuccess();
      onAwardXp(choice.xpAward || 50);
    } else {
      soundFx.playError();
    }
  };

  const handleMinigameComplete = (xpEarned: number) => {
    setMinigameCompleted(true);
    onAwardXp(xpEarned);
  };

  const canAdvance =
    (!panel.choices || choiceAnswered) &&
    (!panel.minigame || minigameCompleted);

  return (
    <div style={{ perspective: '1200px' }} className="my-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={panel.id}
          initial={{
            opacity: 0,
            rotateY: -16,
            scale: 0.95,
            x: 50,
          }}
          animate={{
            opacity: 1,
            rotateY: 0,
            scale: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            rotateY: 16,
            scale: 0.95,
            x: -50,
          }}
          transition={{
            duration: 0.35,
            ease: [0.25, 1, 0.5, 1],
          }}
          className="bg-white border-4 border-black rounded-2xl p-4 md:p-8 shadow-bold-xl relative overflow-hidden bg-halftone"
        >
          {/* Physical Lead Book Fold Corner Indicator */}
          <div className="absolute top-0 right-0 w-7 h-7 bg-amber-200 border-l-2 border-b-2 border-black rounded-bl-lg shadow-bold-sm pointer-events-none opacity-80 flex items-center justify-center font-bebas text-[10px] text-amber-900 font-bold select-none">
            📄
          </div>

          {/* Branch Ribbon Banner */}
      {panel.branchTag && (
        <div className="bg-purple-600 text-white border-3 border-black px-4 py-2 rounded-xl font-bebas text-sm md:text-base tracking-wider mb-4 flex items-center justify-between shadow-bold-md animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-xl animate-bounce">🔀</span>
            <span>ALTERNATIVE STORYLINE BRANCH: <strong>{panel.branchTag}</strong></span>
          </div>
          {panel.branchTitle && (
            <span className="bg-yellow-300 text-black border border-black px-2.5 py-0.5 rounded text-xs font-bold font-body">
              {panel.branchTitle}
            </span>
          )}
        </div>
      )}

      {/* Sound Effect Badge (Top Right Burst) */}
      {panel.soundEffect && (
        <div className="absolute top-2 right-4 z-10 font-bangers text-xl md:text-3xl text-rose-600 bg-yellow-300 border-3 border-black px-3 py-1 rounded-lg transform rotate-6 shadow-bold-sm animate-pulse">
          💥 {panel.soundEffect}
        </div>
      )}

      {/* Narration Box (Yellow Lead Ribbon) */}
      {panel.narrationText && (
        <div className="bg-yellow-300 border-2 border-black px-4 py-1.5 rounded-md font-bebas text-sm text-black tracking-wide mb-4 inline-block shadow-bold-sm font-bold">
          📌 <GlossaryHighlighter text={panel.narrationText} />
        </div>
      )}

      {/* Panel Body: Avatar + Speech Bubble */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Character Card (Left Side) */}
        <div className="md:col-span-4 flex flex-col items-center text-center bg-amber-50 border-3 border-black p-4 rounded-xl shadow-bold-sm relative">
          <div
            className={`w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-black flex items-center justify-center text-5xl shadow-bold-sm ${speaker.avatarBg} mb-2 transition-transform hover:scale-105`}
          >
            {speaker.avatarIcon}
          </div>

          <span className="font-bangers text-xl text-black leading-tight">
            {speaker.name}
          </span>
          <span className="font-body font-bold text-xs text-slate-700 mt-1">
            {speaker.role}
          </span>

          {/* Standard Reference Tag & Pro-Tip Button */}
          {panel.standardBadge && (
            <div className="mt-3 bg-cyan-400 text-black border-2 border-black px-2.5 py-1 rounded-md text-xs font-bangers shadow-bold-sm w-full">
              🏷️ {panel.standardBadge.code}: {panel.standardBadge.title}
            </div>
          )}

          <button
            onClick={() => {
              soundFx.playPop();
              setShowProTipSidebar(true);
            }}
            className="mt-2.5 w-full bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black px-2.5 py-1.5 rounded-lg font-bebas text-xs sm:text-sm font-bold shadow-bold-sm transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer animate-pulse"
            title="Open Lead Auditor Pro-Tip Insights Sidebar"
          >
            <span>💡</span>
            <span>Audit Pro-Tip Insights</span>
          </button>
        </div>

        {/* Speech Bubble (Right Side) */}
        <div className="md:col-span-8 flex flex-col justify-between h-full">
          <div className="relative bg-white border-4 border-black rounded-2xl p-5 md:p-6 shadow-bold-lg mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 border-b border-black/10 pb-1.5">
              <span className="font-bebas text-xs font-bold text-slate-500">
                SPEECH BUBBLE DIALOGUE
              </span>
              <div className="flex items-center gap-2">
                <span className="font-body text-[11px] font-bold text-amber-800 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded hidden sm:inline">
                  💡 Tip: Hover highlighted terms
                </span>
                <button
                  onClick={() => {
                    soundFx.playPop();
                    setShowProTipSidebar(true);
                  }}
                  className="bg-yellow-300 hover:bg-yellow-400 text-black border border-black px-2 py-0.5 rounded font-bebas text-xs font-bold flex items-center gap-1 shadow-bold-sm cursor-pointer"
                >
                  <span>💡 Pro-Tip</span>
                </button>
              </div>
            </div>
            <p className="font-body font-bold text-base md:text-lg text-slate-900 leading-relaxed">
              "<GlossaryHighlighter text={panel.dialogueText} />"
            </p>
          </div>

          {/* Panel Choices (Interactive Decision with Branching Support) */}
          {panel.choices && (
            <div className="space-y-3 my-4">
              <span className="font-bangers text-lg text-rose-600 flex items-center justify-between uppercase">
                <span>❓ Tactical Decision: What is the correct protocol?</span>
                {panel.choices.some((c) => c.nextPanelId) && (
                  <span className="font-bebas text-xs text-purple-700 bg-purple-100 border border-purple-400 px-2 py-0.5 rounded">
                    🔀 Choice-Based Branching Enabled
                  </span>
                )}
              </span>

              {panel.choices.map((choice) => {
                const isSelected = selectedChoiceId === choice.id;

                return (
                  <div key={choice.id} className="flex flex-col gap-1">
                    <button
                      disabled={choiceAnswered}
                      onClick={() => handleSelectChoice(choice)}
                      className={`font-body font-bold text-sm text-left p-3.5 rounded-xl border-3 border-black transition-all shadow-bold-sm flex items-start justify-between gap-2 ${
                        isSelected
                          ? choice.isCorrect
                            ? 'bg-emerald-400 text-black border-emerald-700 shadow-bold'
                            : 'bg-rose-400 text-white border-rose-700 shadow-bold'
                          : 'bg-yellow-50 text-slate-900 hover:bg-yellow-200 cursor-pointer'
                      }`}
                    >
                      <div>
                        <span className="mr-2">👉</span>
                        <GlossaryHighlighter text={choice.text} />
                      </div>

                      {choice.branchLabel && (
                        <span className="shrink-0 font-bebas text-xs bg-purple-200 text-purple-950 border border-black px-2 py-0.5 rounded font-bold shadow-bold-sm">
                          🔀 {choice.branchLabel}
                        </span>
                      )}
                    </button>

                    {/* Feedback popup after selection */}
                    {isSelected && (
                      <div className="space-y-1.5">
                        <div
                          className={`p-3 rounded-lg border-2 border-black font-body text-xs font-bold ${
                            choice.isCorrect
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-500'
                              : 'bg-rose-100 text-rose-900 border-rose-500'
                          }`}
                        >
                          {choice.feedback}
                        </div>

                        {/* Branching Notice */}
                        {choice.nextPanelId && (
                          <div className="p-2.5 rounded-lg bg-purple-100 border-2 border-purple-600 text-purple-950 font-body text-xs font-bold flex flex-wrap items-center justify-between gap-1 animate-fade-in">
                            <span>
                              🔀 <strong>STORYLINE BRANCH ACTIVATED:</strong> {choice.branchOutcomeText || `Path branches to scenario panel (${choice.nextPanelId})`}
                            </span>
                            <span className="font-bebas text-xs bg-purple-300 border border-black px-2 py-0.5 rounded font-bold">
                              Branch Target: {choice.nextPanelId}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Embedded Minigame */}
          {panel.minigame && (
            <InteractiveMinigame
              config={panel.minigame}
              onCompleteMinigame={handleMinigameComplete}
            />
          )}
        </div>
      </div>

      {/* Navigation Footer Controls */}
      <div className="mt-8 pt-4 border-t-3 border-black flex flex-wrap items-center justify-between gap-3">
        <button
          disabled={panelIndex === 0}
          onClick={() => {
            soundFx.playPop();
            onPrevPanel();
          }}
          className={`font-bebas text-lg px-4 py-2 rounded-lg border-2 border-black transition-all ${
            panelIndex === 0
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-50'
              : 'bg-white hover:bg-slate-100 text-black shadow-bold-sm cursor-pointer'
          }`}
        >
          ⬅️ Previous Panel
        </button>

        <div className="flex items-center gap-3">
          <span className="font-bangers text-sm text-slate-600">
            Panel {panelIndex + 1} of {totalPanels}
          </span>
          {onOpenKnowledgeCheck && (
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenKnowledgeCheck();
              }}
              className="font-bebas text-xs bg-yellow-300 hover:bg-yellow-400 text-black border-2 border-black px-2.5 py-1 rounded-md font-bold shadow-bold-sm transition-transform active:scale-95 flex items-center gap-1 cursor-pointer"
              title="Launch interactive drag-and-drop ISO 27017 control matcher"
            >
              <span>🎯</span>
              <span>Mid-Chapter Knowledge Check</span>
            </button>
          )}
        </div>

        {isLastPanel ? (
          <button
            disabled={!canAdvance}
            onClick={() => {
              soundFx.playSuccess();
              onCompleteChapter();
            }}
            className={`font-bangers text-xl px-6 py-2.5 rounded-lg border-3 border-black shadow-bold transition-transform active:scale-95 ${
              canAdvance
                ? 'bg-emerald-400 text-black hover:bg-emerald-300 animate-bounce cursor-pointer'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-60'
            }`}
          >
            Take Chapter Quiz & Claim Badge (3 Qs) 📝
          </button>
        ) : (
          <button
            disabled={!canAdvance}
            onClick={() => {
              soundFx.playPop();
              onNextPanel(selectedBranchTarget || undefined);
            }}
            className={`font-bangers text-xl px-6 py-2.5 rounded-lg border-3 border-black shadow-bold transition-transform active:scale-95 flex items-center gap-2 ${
              canAdvance
                ? selectedBranchTarget
                  ? 'bg-purple-400 text-black hover:bg-purple-300 cursor-pointer animate-pulse'
                  : 'bg-cyan-400 text-black hover:bg-cyan-300 cursor-pointer'
                : 'bg-slate-300 text-slate-500 cursor-not-allowed opacity-60'
            }`}
          >
            <span>{selectedBranchTarget ? `Proceed to Story Branch (🔀 ${selectedBranchLabel || ''})` : 'Next Panel'}</span>
            <span>➡️</span>
          </button>
        )}
      </div>

      {/* Pro-Tip Auditor Insight Sidebar */}
      <ProTipSidebar
        isOpen={showProTipSidebar}
        onClose={() => setShowProTipSidebar(false)}
        panelStandardCode={panel.standardBadge?.code}
        customTip={panel.proTip}
      />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
