import React, { useState } from 'react';
import { Chapter, ScenarioNode, ChoiceOption } from '../types';
import { RiskMatrixWorkshop } from './RiskMatrixWorkshop';
import { Shield, ArrowRight, ArrowLeft, CheckCircle2, XCircle, Award, Sparkles, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChapterViewProps {
  chapter: Chapter;
  onCompleteChapter: (chapterId: number, xpEarned: number) => void;
  onBackToDashboard: () => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onCompleteChapter,
  onBackToDashboard
}) => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [chapterXp, setChapterXp] = useState(0);
  const [workshopCompleted, setWorkshopCompleted] = useState(false);

  const scenario: ScenarioNode = chapter.scenarios[currentScenarioIndex];
  const isLastScenario = currentScenarioIndex === chapter.scenarios.length - 1;

  const handleSelectOption = (option: ChoiceOption) => {
    if (selectedOptionId) return; // already answered
    setSelectedOptionId(option.id);
    setShowExplanation(true);
    if (option.isCorrect) {
      setChapterXp(prev => prev + option.xpGain);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleNext = () => {
    setSelectedOptionId(null);
    setShowExplanation(false);
    setWorkshopCompleted(false);

    if (currentScenarioIndex < chapter.scenarios.length - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
    } else {
      // Chapter completed!
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 }
      });
      onCompleteChapter(chapter.id, chapterXp + 200);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-fadeIn">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between bg-white border-3 border-slate-900 p-4 rounded-2xl shadow-[4px_4px_0px_0px_#0f172a]">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-amber-100 text-slate-900 border-2 border-slate-900 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </button>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-amber-200 border-2 border-slate-900 text-xs font-black font-mono rounded-lg text-slate-900 shadow-[2px_2px_0px_0px_#0f172a]">
            ACT {chapter.id} • SCENARIO {currentScenarioIndex + 1} OF {chapter.scenarios.length}
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-400 border-2 border-slate-900 px-3 py-1 rounded-xl text-slate-900 font-black text-xs font-mono shadow-[2px_2px_0px_0px_#0f172a]">
          <Award className="w-4 h-4" /> +{chapterXp} XP
        </div>
      </div>

      {/* Comic Panel Container */}
      <div className="bg-amber-50 border-4 border-slate-900 rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#0f172a] relative overflow-hidden space-y-6">
        {/* Comic halftone dots */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none"></div>

        {/* Scenario Header */}
        <div className="relative z-10 border-b-3 border-slate-900 pb-4">
          <div className="flex items-center gap-2 text-amber-600 font-mono text-xs font-black uppercase mb-1">
            <Sparkles className="w-4 h-4" /> {chapter.title}
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-mono">
            {scenario.title}
          </h2>
          <p className="text-slate-700 text-sm font-medium mt-1">
            {scenario.subtitle}
          </p>
        </div>

        {/* Comic Speech Bubbles Container */}
        <div className="relative z-10 space-y-6">
          {scenario.dialogues.map((dialogue, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row gap-4 items-start ${
                idx % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Character Avatar Box */}
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-white border-3 border-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-[4px_4px_0px_0px_#0f172a] transform -rotate-2 hover:rotate-0 transition-transform">
                  {dialogue.avatar}
                </div>
                <span className="text-xs font-black text-slate-900 font-mono mt-2 bg-amber-200 px-2 py-0.5 rounded border border-slate-900">
                  {dialogue.speaker}
                </span>
              </div>

              {/* Speech Bubble */}
              <div className="flex-1 relative bg-white border-3 border-slate-900 rounded-2xl p-5 shadow-[5px_5px_0px_0px_#0f172a]">
                {dialogue.actionCallout && (
                  <span className="absolute -top-3 left-4 bg-rose-500 text-white font-black text-[10px] uppercase px-2.5 py-0.5 rounded border-2 border-slate-900 shadow-[2px_2px_0px_0px_#0f172a] font-mono animate-pulse">
                    {dialogue.actionCallout}
                  </span>
                )}
                <p className="text-slate-900 font-medium text-sm md:text-base leading-relaxed">
                  "{dialogue.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Workshop (if specified) */}
        {scenario.id === 'ch4_sc1' && !workshopCompleted && (
          <RiskMatrixWorkshop onComplete={() => setWorkshopCompleted(true)} />
        )}

        {/* Question & Options (if present) */}
        {scenario.question && scenario.options && (scenario.id !== 'ch4_sc1' || workshopCompleted) && (
          <div className="relative z-10 bg-white border-3 border-slate-900 rounded-2xl p-6 shadow-[6px_6px_0px_0px_#0f172a] space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-mono text-sm font-black">
              <MessageSquare className="w-5 h-5 text-amber-600" />
              <span>ISO 31000 DECISION CHALLENGE:</span>
            </div>
            <p className="text-base font-bold text-slate-900">
              {scenario.question}
            </p>

            <div className="space-y-3 pt-2">
              {scenario.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isAnswered = selectedOptionId !== null;

                let btnStyle = 'bg-white text-slate-900 hover:bg-amber-50';
                if (isAnswered) {
                  if (opt.isCorrect) {
                    btnStyle = 'bg-emerald-100 text-emerald-900 border-emerald-700';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-100 text-rose-900 border-rose-700';
                  } else {
                    btnStyle = 'opacity-50 bg-slate-100 text-slate-500';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-xl border-3 border-slate-900 font-bold text-sm shadow-[3px_3px_0px_0px_#0f172a] transition-all flex items-start justify-between gap-4 ${btnStyle}`}
                  >
                    <span className="flex-1">{opt.text}</span>
                    {isAnswered && (
                      <div className="flex-shrink-0">
                        {opt.isCorrect ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                        ) : isSelected ? (
                          <XCircle className="w-6 h-6 text-rose-700" />
                        ) : null}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {showExplanation && selectedOptionId && (
              <div className="mt-6 p-4 rounded-xl border-3 border-slate-900 bg-amber-100 shadow-[4px_4px_0px_0px_#0f172a] space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-black text-xs uppercase px-2.5 py-1 bg-slate-900 text-amber-400 rounded-md">
                    {scenario.options.find(o => o.id === selectedOptionId)?.isCorrect ? 'Correct! 🎉' : 'Incorrect ❌'}
                  </span>
                  {scenario.options.find(o => o.id === selectedOptionId)?.isoReference && (
                    <span className="font-mono font-black text-xs text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-900">
                      {scenario.options.find(o => o.id === selectedOptionId)?.isoReference}
                    </span>
                  )}
                </div>
                <p className="text-slate-800 text-sm font-medium">
                  {scenario.options.find(o => o.id === selectedOptionId)?.feedback}
                </p>
                {scenario.explanation && (
                  <p className="text-slate-700 text-xs font-semibold pt-2 border-t border-slate-300">
                    💡 <span className="underline">Standard Context:</span> {scenario.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Bottom Action Footer */}
        <div className="flex justify-end pt-4">
          {(!scenario.question || showExplanation) && (
            <button
              onClick={handleNext}
              className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-black rounded-2xl border-4 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] transition-transform hover:scale-105 flex items-center gap-2 uppercase font-mono tracking-wider cursor-pointer"
            >
              {isLastScenario ? 'Complete Act & Claim Badge! 🏆' : 'Next Scenario'}
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
