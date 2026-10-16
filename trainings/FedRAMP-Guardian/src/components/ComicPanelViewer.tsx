import React, { useState } from 'react';
import { ComicPanel, ChoiceOption } from '../types';
import { CHARACTERS } from '../data/characters';
import { playSound } from '../utils/sound';
import { getDecisionForPanel, DecisionOption } from '../data/decisionTree';
import { GlossaryAnnotatedText } from './GlossaryAnnotatedText';
import { ArrowLeft, ArrowRight, Zap, BookMarked, MessageSquare, GitFork, CheckCircle2, AlertTriangle, Clock, Sparkles } from 'lucide-react';

interface Props {
  panel: ComicPanel;
  currentEpisodeId: number;
  currentPanelIndex: number;
  totalPanels: number;
  soundMuted: boolean;
  userDecisions?: Record<string, string>;
  onNextPanel: () => void;
  onPrevPanel: () => void;
  onScoreBonus: (bonus: number) => void;
  onMakeDecision?: (decisionId: string, optionId: string) => void;
  onOpenDecisionTree?: () => void;
  onStartQuiz: () => void;
}

export const ComicPanelViewer: React.FC<Props> = ({
  panel,
  currentEpisodeId,
  currentPanelIndex,
  totalPanels,
  soundMuted,
  userDecisions = {},
  onNextPanel,
  onPrevPanel,
  onScoreBonus,
  onMakeDecision,
  onOpenDecisionTree,
  onStartQuiz
}) => {
  const [selectedChoiceIndex, setSelectedChoiceIndex] = useState<number | null>(null);
  const [choiceFeedback, setChoiceFeedback] = useState<string | null>(null);

  const character = CHARACTERS[panel.speakerId];
  const decisionNode = getDecisionForPanel(currentEpisodeId, currentPanelIndex);

  const activeDecisionOptId = decisionNode ? (userDecisions[decisionNode.id] || null) : null;
  const chosenDecisionOption = decisionNode && activeDecisionOptId
    ? decisionNode.options.find(o => o.id === activeDecisionOptId)
    : null;

  const handleSelectChoice = (choice: ChoiceOption, index: number) => {
    setSelectedChoiceIndex(index);
    setChoiceFeedback(choice.feedback);
    onScoreBonus(choice.scoreBonus);
    if (choice.soundEffect) {
      playSound(choice.soundEffect, soundMuted);
    }
  };

  const handleSelectDecisionOption = (option: DecisionOption) => {
    if (decisionNode && onMakeDecision) {
      onMakeDecision(decisionNode.id, option.id);
      onScoreBonus(option.scoreBonus);
      if (option.complianceImpact === 'optimal') {
        playSound('chime', soundMuted);
      } else if (option.complianceImpact === 'critical_failure') {
        playSound('error', soundMuted);
      } else {
        playSound('click', soundMuted);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* CAPTION BOX OVERLAY */}
      {panel.captionText && (
        <div className="bg-yellow-300 border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] px-4 py-2 rounded-lg font-display text-lg tracking-wider text-black inline-block uppercase">
          📍 <GlossaryAnnotatedText text={panel.captionText} />
        </div>
      )}

      {/* MAIN COMIC PANEL FRAME */}
      <div
        className={`comic-card bg-gradient-to-br ${panel.bgGradient} rounded-2xl p-6 relative overflow-visible space-y-6 min-h-[380px] flex flex-col justify-between`}
      >
        {/* SOUND EFFECT BURST TEXT */}
        {panel.soundEffectText && (
          <div className="absolute top-4 right-4 z-10 animate-pulse pointer-events-none">
            <div className="bg-rose-500 text-yellow-300 border-3 border-black px-4 py-1.5 rounded-full font-comic text-2xl tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-6">
              ⚡ {panel.soundEffectText}
            </div>
          </div>
        )}

        {/* DIALOGUE & AVATAR ROW */}
        <div className="flex flex-col md:flex-row items-start gap-6 pt-2">
          {/* Character Avatar */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white p-2">
              <div
                dangerouslySetInnerHTML={{ __html: character.avatarSvg }}
                className="w-full h-full"
              />
            </div>
            <div className={`px-3 py-1 rounded-full border-2 border-black font-display text-sm ${character.badgeBg}`}>
              {character.name}
            </div>
            <span className="text-xs font-sans font-bold text-slate-800 text-center max-w-[130px]">
              {character.title}
            </span>
          </div>

          {/* Speech Bubble */}
          <div className="flex-1 w-full space-y-4">
            <div className={`comic-speech-bubble p-5 speech-tail-left ${character.bubbleColor}`}>
              <div className="flex items-center justify-between pb-2 mb-2 border-b-2 border-black">
                <span className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> {character.name} Says:
                </span>
                {panel.nistRef && (
                  <span className="bg-black text-yellow-300 font-mono text-xs px-2 py-0.5 rounded font-bold">
                    NIST {panel.nistRef}
                  </span>
                )}
              </div>
              <p className="font-sans text-base sm:text-lg text-slate-900 font-medium leading-relaxed">
                "<GlossaryAnnotatedText text={panel.dialogue} />"
              </p>
            </div>

            {/* BRANCHING NARRATIVE SECURITY DECISION NODE */}
            {decisionNode && (
              <div className="bg-amber-50 border-3 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black pb-2">
                  <div className="flex items-center gap-2">
                    <GitFork className="w-6 h-6 text-rose-600 shrink-0" />
                    <h4 className="font-display font-extrabold text-lg text-slate-900 uppercase tracking-wide">
                      ⚡ BRANCHING SECURITY DECISION: {decisionNode.title}
                    </h4>
                  </div>

                  {onOpenDecisionTree && (
                    <button
                      onClick={onOpenDecisionTree}
                      className="bg-black text-yellow-300 hover:bg-slate-900 text-xs font-mono font-bold px-3 py-1 rounded-lg border border-yellow-300 flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                      <GitFork className="w-3.5 h-3.5" /> DECISION TREE
                    </button>
                  )}
                </div>

                <p className="text-xs sm:text-sm font-sans font-bold text-slate-800 leading-snug">
                  "<GlossaryAnnotatedText text={decisionNode.dilemma} />"
                </p>

                {/* DECISION OPTIONS GRID */}
                <div className="grid grid-cols-1 gap-2.5">
                  {decisionNode.options.map((option) => {
                    const isChosen = activeDecisionOptId === option.id;

                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSelectDecisionOption(option)}
                        className={`text-left p-3.5 rounded-xl border-2 border-black font-sans transition-all space-y-1 ${
                          isChosen
                            ? 'bg-yellow-300 text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                            : 'bg-white hover:bg-yellow-100 text-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-sm">
                          <span>{isChosen ? '✔ ACTIVE BRANCH: ' : '👉 '} {option.label}</span>
                          <span className="font-mono text-xs bg-black text-yellow-300 px-2 py-0.5 rounded font-extrabold">
                            +{option.scoreBonus} PTS
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 font-medium">
                          {option.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* CONSEQUENCE FEEDBACK BOX */}
                {chosenDecisionOption && (
                  <div className="bg-slate-900 text-white border-2 border-black p-3.5 rounded-xl space-y-2 animate-fade-in shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex items-center justify-between">
                      <span className="font-comic text-yellow-300 font-extrabold text-sm tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-yellow-300" /> CONFLICT & CONSEQUENCE OUTCOME:
                      </span>
                      <span className="font-mono text-xs text-emerald-400 font-bold">
                        {chosenDecisionOption.timeImpactDays > 0 ? `+${chosenDecisionOption.timeImpactDays} Days Audit Delay` : 'Zero Delay (Optimal)'}
                      </span>
                    </div>

                    <div className="bg-black/90 p-2.5 rounded-lg border border-slate-700">
                      <span className="font-display font-bold text-xs text-yellow-300 block mb-0.5">
                        {chosenDecisionOption.consequenceTitle}
                      </span>
                      <p className="text-xs text-slate-200 font-medium leading-relaxed">
                        {chosenDecisionOption.consequenceDetails}
                      </p>
                    </div>

                    <div className="text-[10px] font-mono text-slate-400 text-right">
                      NIST Reference: {chosenDecisionOption.nistRef}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* INTERACTIVE CHOICE BRANCHES */}
            {panel.choices && panel.choices.length > 0 && !decisionNode && (
              <div className="bg-white border-3 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3">
                <h4 className="font-display text-lg text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" /> WHAT WOULD YOU ASK OR DECIDE?
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {panel.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectChoice(choice, idx)}
                      disabled={selectedChoiceIndex !== null}
                      className={`text-left p-3 rounded-lg border-2 border-black font-sans text-sm font-bold transition-all ${
                        selectedChoiceIndex === idx
                          ? 'bg-yellow-300 text-black border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-900'
                      }`}
                    >
                      🔹 {choice.text}
                    </button>
                  ))}
                </div>

                {choiceFeedback && (
                  <div className="bg-sky-100 border-2 border-black p-3 rounded-lg font-sans text-xs text-sky-950 font-bold">
                    💡 {choiceFeedback} (+10 PTS)
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* LEARNING HIGHLIGHTS CALLOUT */}
        {panel.learningHighlights && panel.learningHighlights.length > 0 && (
          <div className="bg-amber-100 border-2 border-black p-4 rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] space-y-2">
            <div className="flex items-center gap-2 font-display text-base text-amber-950 font-bold uppercase">
              <BookMarked className="w-5 h-5 text-amber-800" /> KEY FEDRAMP TAKEAWAYS FOR THIS PANEL:
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm font-sans font-semibold text-slate-900">
              {panel.learningHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/80 p-2 rounded border border-black/20">
                  <span className="text-amber-600 font-bold">✔</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* PANEL NAVIGATION FOOTER */}
      <div className="flex items-center justify-between pt-2 font-sans">
        <button
          onClick={onPrevPanel}
          disabled={currentPanelIndex === 0}
          className="comic-btn bg-white hover:bg-slate-100 text-black px-4 py-2 rounded.lg font-bold text-sm flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" /> PREVIOUS PANEL
        </button>

        <div className="font-display text-lg text-slate-800">
          PANEL {currentPanelIndex + 1} OF {totalPanels}
        </div>

        {currentPanelIndex < totalPanels - 1 ? (
          <button
            onClick={onNextPanel}
            className="comic-btn bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-2.5 rounded-lg font-bold text-base flex items-center gap-2"
          >
            NEXT PANEL <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={onStartQuiz}
            className="comic-btn bg-emerald-400 hover:bg-emerald-300 text-black px-6 py-2.5 rounded-lg font-bold text-base flex items-center gap-2 animate-bounce"
          >
            TAKE CHAPTER QUIZ <Zap className="w-5 h-5 fill-current" />
          </button>
        )}
      </div>
    </div>
  );
};
