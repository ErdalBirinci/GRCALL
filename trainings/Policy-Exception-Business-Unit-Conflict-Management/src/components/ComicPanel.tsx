import React, { useState } from 'react';
import { ScenarioStage, DialogueChoice, CharacterMood } from '../types';
import { CharacterAvatar } from './CharacterAvatar';
import { soundFX } from '../utils/soundEffects';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, AlertTriangle, Scale, CheckCircle2, Info, Eye, Zap } from 'lucide-react';
import { highlightGRCTerms } from './GRCTermHighlighter';

interface ComicPanelProps {
  stage: ScenarioStage;
  onChoiceSelected: (choice: DialogueChoice) => void;
}

export const ComicPanel: React.FC<ComicPanelProps> = ({ stage, onChoiceSelected }) => {
  const [hoveredChoice, setHoveredChoice] = useState<DialogueChoice | null>(null);
  const [activeFeedback, setActiveFeedback] = useState<{
    choice: DialogueChoice;
    soundFxName?: string;
  } | null>(null);

  const handleSelectChoice = (choice: DialogueChoice) => {
    if (choice.soundEffect) {
      soundFX.playSound(choice.soundEffect);
    } else {
      soundFX.playSound('CLICK');
    }

    setActiveFeedback({
      choice,
      soundFxName: choice.soundEffect
    });
  };

  const handleConfirmNext = () => {
    if (activeFeedback) {
      const nextChoice = activeFeedback.choice;
      setActiveFeedback(null);
      onChoiceSelected(nextChoice);
    }
  };

  const getApproachBadge = (type: DialogueChoice['approachType']) => {
    switch (type) {
      case 'diplomatic':
        return { label: '🤝 STRATEGIC PARTNER', bg: 'bg-emerald-500 text-white' };
      case 'strict':
        return { label: '🛑 HARDLINE BLOCKER', bg: 'bg-red-600 text-white' };
      case 'capitulating':
        return { label: '⚠️ RUBBER STAMP', bg: 'bg-amber-500 text-black' };
      case 'innovative':
        return { label: '💡 INNOVATIVE GRC', bg: 'bg-cyan-500 text-black' };
    }
  };

  // Calculates dynamic comic emotion reaction & sound caption for stakeholder preview
  const getStakeholderReaction = (
    choice: DialogueChoice,
    defaultMood: CharacterMood
  ): { mood: CharacterMood; caption: string } => {
    const { businessScore, securityScore, auditScore, trustScore } = choice.impact;

    if (choice.approachType === 'strict') {
      return { mood: 'angry', caption: '💢 FUMING!' };
    }

    if (choice.approachType === 'capitulating') {
      return { mood: 'stressed', caption: '💦 SWEATING!' };
    }

    if (choice.approachType === 'innovative') {
      return { mood: 'thoughtful', caption: '💡 IMPRESSED!' };
    }

    if (businessScore >= 5 || trustScore >= 5) {
      return { mood: 'triumphant', caption: '✨ PLEASED!' };
    }

    if (businessScore < 0) {
      return { mood: 'stressed', caption: '😰 PANICKING!' };
    }

    if (securityScore >= 5) {
      return { mood: 'relieved', caption: '😮‍💨 REASSURED' };
    }

    return { mood: defaultMood, caption: '💬 LISTENING' };
  };

  const currentHoverReaction = hoveredChoice
    ? getStakeholderReaction(hoveredChoice, stage.speakerMood)
    : null;

  return (
    <div className="max-w-5xl mx-auto p-2 sm:p-4 md:p-6 select-none">
      {/* Chapter & Location Caption Card */}
      <div className="bg-yellow-400 border-3 sm:border-4 border-black p-2.5 sm:p-3 rounded-none shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-2 transform -rotate-0.5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="bg-black text-yellow-300 font-black px-2 py-0.5 text-[10px] sm:text-xs uppercase tracking-wider border border-yellow-300">
            {stage.chapterTitle}
          </span>
          <span className="font-extrabold text-[11px] sm:text-xs text-black uppercase tracking-wide">
            {stage.panelSubtitle}
          </span>
        </div>
        <div className="text-[10px] sm:text-[11px] font-black uppercase text-black bg-white px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_#000] flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-yellow-500 animate-pulse shrink-0" />
          <span>DECISION POINT</span>
        </div>
      </div>

      {/* Context Banner */}
      {stage.contextBanner && (
        <div className="bg-cyan-100 border-2 sm:border-3 border-black p-2.5 sm:p-3 mb-4 sm:mb-6 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] flex items-start gap-2.5 sm:gap-3">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-800 shrink-0 mt-0.5" />
          <div className="text-[11px] sm:text-xs font-bold text-cyan-950 leading-relaxed">
            {highlightGRCTerms(stage.contextBanner)}
          </div>
        </div>
      )}

      {/* Primary Comic Panel Cell */}
      <div className="relative bg-amber-50/40 border-3 sm:border-4 border-black p-3 sm:p-6 md:p-8 rounded-none shadow-[6px_6px_0px_#000] sm:shadow-[8px_8px_0px_#000] mb-6 sm:mb-8 overflow-hidden bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* Left Column: Character Avatar with Dynamic Comic Emotion Icon */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-2.5 sm:p-3 pt-5 sm:pt-6 bg-white/95 border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] relative">
            <CharacterAvatar
              name={stage.speaker.name}
              department={stage.speaker.department}
              avatarColor={stage.speaker.avatarColor}
              mood={stage.speakerMood}
              size="lg"
              previewMood={currentHoverReaction?.mood}
              reactionCaption={currentHoverReaction?.caption}
            />
          </div>

          {/* Right Column: Dynamic Comic Speech Bubble */}
          <div className="md:col-span-8 relative">
            <div className="relative bg-white border-3 sm:border-4 border-black p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] z-10">
              {/* Comic Speech Pointer Tail */}
              <div className="hidden md:block absolute -left-5 top-10 w-0 h-0 border-t-[14px] border-t-transparent border-r-[22px] border-r-black border-b-[14px] border-b-transparent" />
              <div className="hidden md:block absolute -left-3 top-10 w-0 h-0 border-t-[10px] border-t-transparent border-r-[18px] border-r-white border-b-[10px] border-b-transparent" />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2 border-b-2 border-zinc-200">
                <span className="font-black text-[10px] sm:text-xs uppercase tracking-wider text-black bg-yellow-300 px-2 sm:px-2.5 py-0.5 border border-black shadow-[1px_1px_0px_#000]">
                  {stage.speaker.name} ({stage.speaker.title})
                </span>

                {hoveredChoice && (
                  <span className="text-[9px] sm:text-[10px] font-black uppercase text-red-600 bg-red-100 border border-red-600 px-1.5 sm:px-2 py-0.5 animate-pulse flex items-center gap-1">
                    <Eye className="w-3 h-3 shrink-0" />
                    <span>EMOTION PREVIEW</span>
                  </span>
                )}
              </div>

              <div className="font-extrabold text-sm sm:text-base md:text-lg text-black leading-relaxed italic tracking-tight">
                "{highlightGRCTerms(stage.speechText)}"
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogue Choices Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-black" />
            <h3 className="font-black text-sm uppercase tracking-wider text-black bg-black text-white px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000]">
              CHOOSE YOUR ADVISORY RESPONSE:
            </h3>
          </div>
          <span className="text-[10px] font-bold text-zinc-600 uppercase hidden sm:inline">
            💡 Hover options to preview stakeholder emotional reaction
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {stage.choices.map((choice, index) => {
            const badge = getApproachBadge(choice.approachType);
            const choiceReaction = getStakeholderReaction(choice, stage.speakerMood);

            return (
              <motion.button
                key={choice.id}
                whileHover={{ scale: 1.01, x: 4 }}
                whileTap={{ scale: 0.99 }}
                onMouseEnter={() => {
                  soundFX.playSound('CLICK');
                  setHoveredChoice(choice);
                }}
                onMouseLeave={() => setHoveredChoice(null)}
                onClick={() => handleSelectChoice(choice)}
                className="w-full text-left bg-white border-2 sm:border-3 border-black p-3.5 sm:p-5 shadow-[3px_3px_0px_#000] sm:shadow-[5px_5px_0px_#000] hover:bg-yellow-100 transition-colors relative group cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black text-white font-black text-[10px] sm:text-xs flex items-center justify-center border border-black shadow-[1px_1px_0px_#000] shrink-0">
                      {index + 1}
                    </span>
                    <span className={`text-[9px] sm:text-[10px] font-black uppercase px-1.5 sm:px-2 py-0.5 border border-black rounded shadow-[1px_1px_0px_#000] ${badge.bg}`}>
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="text-[9px] sm:text-[10px] font-black uppercase px-1.5 sm:px-2 py-0.5 border border-black bg-zinc-900 text-yellow-300 shadow-[1px_1px_0px_#000]">
                      STAKEHOLDER: {choiceReaction.caption}
                    </span>

                    {choice.subtitle && (
                      <span className="text-[11px] sm:text-xs font-extrabold text-zinc-600 italic">
                        {choice.subtitle}
                      </span>
                    )}
                  </div>
                </div>

                <div className="font-bold text-xs sm:text-sm md:text-base text-black leading-snug">
                  {highlightGRCTerms(choice.text)}
                </div>

                {/* Score Preview Hints */}
                <div className="mt-2.5 pt-2 border-t border-zinc-200 flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] font-extrabold">
                  <span className={choice.impact.businessScore >= 0 ? 'text-emerald-700' : 'text-red-700'}>
                    Biz: {choice.impact.businessScore >= 0 ? `+${choice.impact.businessScore}` : choice.impact.businessScore}
                  </span>
                  <span className={choice.impact.securityScore >= 0 ? 'text-cyan-700' : 'text-red-700'}>
                    Sec: {choice.impact.securityScore >= 0 ? `+${choice.impact.securityScore}` : choice.impact.securityScore}
                  </span>
                  <span className={choice.impact.auditScore >= 0 ? 'text-indigo-700' : 'text-red-700'}>
                    Audit: {choice.impact.auditScore >= 0 ? `+${choice.impact.auditScore}` : choice.impact.auditScore}
                  </span>
                  <span className={choice.impact.trustScore >= 0 ? 'text-purple-700' : 'text-red-700'}>
                    Trust: {choice.impact.trustScore >= 0 ? `+${choice.impact.trustScore}` : choice.impact.trustScore}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Decision Outcome & Sound FX Splash Modal Overlay */}
      <AnimatePresence>
        {activeFeedback && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white border-3 sm:border-4 border-black p-4 sm:p-6 md:p-8 max-w-2xl w-full shadow-[8px_8px_0px_#000] sm:shadow-[12px_12px_0px_#000] relative my-auto max-h-[90vh] overflow-y-auto"
            >
              {/* Dynamic Sound Effect Splash Header */}
              {activeFeedback.soundFxName && (
                <div className="mb-3 sm:mb-4 text-center">
                  <span className="inline-block bg-red-600 text-yellow-300 font-black text-xl sm:text-3xl md:text-5xl px-3 sm:px-6 py-1.5 sm:py-2 border-3 sm:border-4 border-black shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] transform -rotate-2 tracking-tighter uppercase animate-bounce">
                    💥 {activeFeedback.soundFxName} 💥
                  </span>
                </div>
              )}

              {/* Stakeholder Response Feedback */}
              <div className="bg-yellow-100 border-2 sm:border-3 border-black p-3 sm:p-4 mb-3 sm:mb-4 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
                <div className="flex items-center gap-2 mb-1.5 text-black font-black text-[10px] sm:text-xs uppercase tracking-wider border-b border-black/20 pb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>STAKEHOLDER OUTCOME</span>
                </div>
                <div className="font-bold text-xs sm:text-sm md:text-base text-black leading-relaxed">
                  {highlightGRCTerms(activeFeedback.choice.feedback)}
                </div>
              </div>

              {/* GRC Framework Governance Insight */}
              <div className="bg-indigo-50 border-2 sm:border-3 border-black p-3 sm:p-4 mb-4 sm:mb-6 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
                <div className="flex items-center gap-2 mb-1.5 text-indigo-900 font-black text-[10px] sm:text-xs uppercase tracking-wider border-b border-indigo-200 pb-1">
                  <Info className="w-4 h-4 text-indigo-700 shrink-0" />
                  <span>GRC GOVERNANCE INSIGHT (NIST / ISO / ISACA)</span>
                </div>
                <div className="font-extrabold text-[11px] sm:text-xs md:text-sm text-indigo-950 leading-normal">
                  {highlightGRCTerms(activeFeedback.choice.frameworkNote)}
                </div>
              </div>

              {/* Next Step Action Button */}
              <button
                onClick={handleConfirmNext}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-sm sm:text-base uppercase py-2.5 sm:py-3 border-2 sm:border-3 border-black shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000] active:translate-y-0.5 transition-transform flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>CONTINUE NARRATIVE</span>
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 shrink-0" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
